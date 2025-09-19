'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useForm, FormProvider, useFormContext } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Calendar as CalendarIcon, ChevronLeft, Home, Calendar, User, HelpCircle, Wallet, UploadCloud, File, X, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarPicker } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { getVehicleById, Vehicle } from '@/services/vehicle-service';
import { addBooking, BookingData } from '@/services/booking-service';
import { upsertUser } from '@/services/user-service';


const navItems = [
    { icon: <Home />, label: 'Home', href: '/home' },
    { icon: <Calendar />, label: 'Bookings', href: '/booking' },
    { icon: <User />, label: 'Profile', href: '/profile' },
    { icon: <HelpCircle />, label: 'Support', href: '/support' },
    { icon: <Wallet />, label: 'Wallet', href: '#' },
];

const personalDetailsSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  location: z.string().min(1, 'Location is required'),
  pickupDate: z.date({ required_error: 'Pickup date is required.' }),
});

type PersonalDetailsValues = z.infer<typeof personalDetailsSchema>;

const kycSchema = z.object({
  aadhaarFront: z.instanceof(File).optional(),
  aadhaarBack: z.instanceof(File).optional(),
});
type KycValues = z.infer<typeof kycSchema>;

const paymentSchema = z.object({
  method: z.enum(['credit-card', 'debit-card', 'upi'], { required_error: 'Please select a payment method.'}),
});
type PaymentValues = z.infer<typeof paymentSchema>;

export default function BookingFormPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();

  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [bookingDetails, setBookingDetails] = useState<Partial<PersonalDetailsValues & KycValues & PaymentValues>>({});
  
  const [aadhaarFront, setAadhaarFront] = useState<File | null>(null);
  const [aadhaarBack, setAadhaarBack] = useState<File | null>(null);

  const methods = useForm({
    resolver: zodResolver(
      step === 1 ? personalDetailsSchema : step === 2 ? kycSchema : paymentSchema
    ),
    defaultValues: {
        pickupDate: new Date(),
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        methods.reset({
            name: currentUser.displayName || '',
            email: currentUser.email || '',
            phone: currentUser.phoneNumber || '',
        });
        
        const vehicleId = Array.isArray(id) ? id[0] : id;
        getVehicleById(vehicleId)
          .then(v => {
            if (v) {
              setVehicle(v);
            } else {
              toast({ variant: 'destructive', title: 'Error', description: 'Vehicle not found.' });
              router.push('/home');
            }
          })
          .finally(() => setLoading(false));

      } else {
        router.push('/');
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router, id, methods, toast]);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, side: 'front' | 'back') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (side === 'front') {
        setAadhaarFront(file);
      } else {
        setAadhaarBack(file);
      }
    }
  };


  const nextStep = (data: any) => {
    setBookingDetails(prev => ({...prev, ...data}));
    setStep(s => s + 1);
  };
  
  const prevStep = () => {
    setStep(s => s - 1);
  }

  const confirmBooking = async (data: any) => {
    if (!user || !vehicle) {
        toast({ variant: 'destructive', title: 'Error', description: 'User or vehicle not found.' });
        return;
    }
    const finalDetails = {...bookingDetails, ...data, aadhaarFront, aadhaarBack};
    
    const newBooking: BookingData = {
        userId: user.uid,
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        vehicleImage: vehicle.imageUrl,
        vehicleImageHint: vehicle.imageHint,
        pickupDate: (finalDetails.pickupDate as Date).toISOString(),
        status: 'On Review',
        paymentMethod: finalDetails.method as string,
        totalAmount: vehicle.price,
    };
    
    try {
        await addBooking(user.uid, newBooking);

        // Create or update user profile for admin panel
        await upsertUser(user.uid, {
            id: user.uid,
            name: finalDetails.name as string,
            email: finalDetails.email as string,
            photoURL: user.photoURL,
            kycStatus: 'Pending',
            status: 'Active',
            // In a real app, you would upload these files to storage and save the URLs
            aadhaarFrontUrl: 'placeholder/url/front.jpg',
            aadhaarBackUrl: 'placeholder/url/back.jpg',
        });

        toast({
            title: "Booking Confirmed!",
            description: `Your booking for ${vehicle?.name} is now under review.`
        });
        router.push('/booking');
    } catch (error) {
        toast({ variant: 'destructive', title: 'Booking Failed', description: 'Could not save your booking. Please try again.' });
    }
  };

  const onSubmit = step === 1 ? nextStep : step === 2 ? nextStep : confirmBooking;

  if (loading || !vehicle) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
      <header className="p-4 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={step === 1 ? () => router.back() : prevStep}>
          <ChevronLeft />
        </Button>
        <h1 className="text-xl font-bold font-headline">
            {step === 1 && "Personal Details"}
            {step === 2 && "KYC Verification"}
            {step === 3 && "Payment"}
        </h1>
      </header>

      <main className="flex-1 px-4 space-y-6 pb-40">
        <ProgressIndicator currentStep={step} />

        <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && <PersonalDetailsForm />}
        {step === 2 && (
            <KYCForm 
                aadhaarFront={aadhaarFront}
                aadhaarBack={aadhaarBack}
                setAadhaarFront={setAadhaarFront}
                setAadhaarBack={setAadhaarBack}
                handleFileChange={handleFileChange}
            />
        )}
        {step === 3 && <PaymentForm vehicle={vehicle} />}

        <div className="p-6 fixed bottom-16 left-0 right-0 max-w-sm mx-auto bg-card">
            <Button size="lg" className="w-full" type="submit">
                {step === 1 && "Proceed to KYC"}
                {step === 2 && "Proceed to Payment"}
                {step === 3 && "Confirm Booking"}
            </Button>
        </div>
        </form>

      </main>
      
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t max-w-sm mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col h-auto p-1 items-center justify-center gap-1 text-muted-foreground data-[active=true]:text-primary"
            >
              {React.cloneElement(item.icon, {
                className: '',
              })}
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </div>
    </FormProvider>
  );
}

const ProgressIndicator = ({ currentStep }: { currentStep: number }) => {
    const steps = ["Personal", "KYC", "Payment"];
    return (
        <div className="flex justify-between items-center mb-6">
            {steps.map((label, index) => (
                <React.Fragment key={label}>
                    <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index + 1 <= currentStep ? 'bg-primary' : 'bg-secondary'}`}>
                           {index + 1 < currentStep ? <CheckCircle className="w-5 h-5 text-primary-foreground" /> : <span className="text-primary-foreground">{index + 1}</span>}
                        </div>
                        <p className="text-xs mt-2">{label}</p>
                    </div>
                    {index < steps.length - 1 && <div className={`flex-1 h-1 mx-2 ${index + 1 < currentStep ? 'bg-primary' : 'bg-secondary'}`}></div>}
                </React.Fragment>
            ))}
        </div>
    );
};

const PersonalDetailsForm = () => {
    const { register, formState: { errors }, setValue, watch } = useFormContext<PersonalDetailsValues>();
    const pickupDate = watch('pickupDate');

    return (
        <div className="space-y-4">
            <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" {...register('name')} className="bg-card"/>
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
            <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...register('email')} className="bg-card"/>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" {...register('phone')} className="bg-card"/>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>
            <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register('location')} placeholder="e.g., Koramangala, Bangalore" className="bg-card"/>
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
            </div>
            <div>
                <Label htmlFor="pickupDate">Pickup Date & Time</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal bg-card",
                            !pickupDate && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {pickupDate ? format(pickupDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <CalendarPicker
                            mode="single"
                            selected={pickupDate}
                            onSelect={(date) => setValue('pickupDate', date as Date, {shouldValidate: true})}
                            initialFocus
                        />
                    </PopoverContent>
                </Popover>
                {errors.pickupDate && <p className="text-red-500 text-xs mt-1">{errors.pickupDate.message}</p>}
            </div>
        </div>
    );
};

const KYCForm = ({ aadhaarFront, aadhaarBack, setAadhaarFront, setAadhaarBack, handleFileChange }: any) => (
    <div className="space-y-6">
        <div>
            <h2 className="text-xl font-bold">Upload Aadhaar Card</h2>
            <p className="text-muted-foreground text-sm">
                Please upload a clear image of both the front and back of your Aadhaar Card. Ensure all details are visible.
            </p>
        </div>
        <FileUploadBox 
            id="aadhaarFront" 
            label="Upload Front Side" 
            file={aadhaarFront}
            onFileChange={(e) => handleFileChange(e, 'front')}
            onFileRemove={() => setAadhaarFront(null)}
        />
        <FileUploadBox
            id="aadhaarBack" 
            label="Upload Back Side"
            file={aadhaarBack}
            onFileChange={(e) => handleFileChange(e, 'back')}
            onFileRemove={() => setAadhaarBack(null)}
        />
    </div>
);

const FileUploadBox = ({ id, label, file, onFileChange, onFileRemove }: { id: string, label: string, file: File | null, onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void, onFileRemove: () => void }) => {
    return (
        <div className="border-2 border-dashed border-border rounded-xl p-6 text-center space-y-2">
            {!file ? (
                <>
                    <div className="flex justify-center">
                        <div className="bg-secondary p-3 rounded-full">
                           <UploadCloud className="w-6 h-6 text-primary" />
                        </div>
                    </div>
                    <h3 className="font-semibold">{label}</h3>
                    <p className="text-xs text-muted-foreground">Tap to choose a file from your device</p>
                    <div className="pt-2">
                        <Button asChild variant="outline" className="bg-card">
                            <label htmlFor={id} className="cursor-pointer">
                                Choose File
                                <Input id={id} type="file" className="hidden" onChange={onFileChange} accept="image/*,.pdf" />
                            </label>
                        </Button>
                    </div>
                </>
            ) : (
                 <div className="flex items-center justify-between bg-secondary p-3 rounded-lg">
                    <div className="flex items-center gap-3">
                        <File className="w-5 h-5 text-primary"/>
                        <span className="text-sm font-medium truncate">{file.name}</span>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onFileRemove} className="w-6 h-6">
                        <X className="w-4 h-4"/>
                    </Button>
                 </div>
            )}
        </div>
    )
}

const PaymentForm = ({ vehicle }: { vehicle: Vehicle }) => {
    const { register, formState: { errors } } = useFormContext<PaymentValues>();
    return (
        <div className="space-y-6">
             <div>
                <h3 className="text-lg font-semibold font-headline mb-3">Booking Summary</h3>
                <div className="space-y-2 text-sm bg-card p-4 rounded-lg">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Vehicle</span>
                        <span>{vehicle.name}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Price per day</span>
                        <span>₹{vehicle.price}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                        <span>Total Amount</span>
                        <span>₹{vehicle.price}</span>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold font-headline mb-3">Select Payment Method</h3>
                <RadioGroup {...register('method')} className="space-y-2">
                     <Label className="flex items-center space-x-2 bg-card p-4 rounded-lg cursor-pointer">
                        <RadioGroupItem value="credit-card" id="credit-card" />
                        <span>Credit Card</span>
                    </Label>
                    <Label className="flex items-center space-x-2 bg-card p-4 rounded-lg cursor-pointer">
                        <RadioGroupItem value="debit-card" id="debit-card" />
                        <span>Debit Card</span>
                    </Label>
                     <Label className="flex items-center space-x-2 bg-card p-4 rounded-lg cursor-pointer">
                        <RadioGroupItem value="upi" id="upi" />
                        <span>UPI</span>
                    </Label>
                </RadioGroup>
                {errors.method && <p className="text-red-500 text-xs mt-1">{errors.method.message}</p>}
            </div>
        </div>
    )
};