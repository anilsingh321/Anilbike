
import { Bike } from 'lucide-react';
import * as React from 'react';

export function RideEaseLogo(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  const { className, ...rest } = props;
  return (
    <div
      className={`flex items-center justify-center bg-primary rounded-2xl ${className}`}
      style={{ width: rest.width, height: rest.height }}
    >
        <Bike className='text-primary-foreground' size={40}/>
    </div>
  );
}
