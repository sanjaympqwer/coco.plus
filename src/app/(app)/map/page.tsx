
'use client'

import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";


export default function MapPage() {
  const mapBackground = PlaceHolderImages.find(p => p.id === 'map-background');

  return (
    <div>
      <PageHeader title="Live Map" />
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative w-full aspect-[16/9]">
            {mapBackground && (
                <Image 
                    src={mapBackground.imageUrl} 
                    alt="Live map" 
                    fill 
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={mapBackground.imageHint}
                />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
