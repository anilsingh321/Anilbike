
import { Bike } from 'lucide-react';
import * as React from 'react';

export function RideEaseLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <div
      className="flex items-center justify-center bg-primary rounded-2xl"
      style={{ width: props.width, height: props.height }}
    >
        <Bike className='text-primary-foreground' size={40}/>
    </div>
  );
}
