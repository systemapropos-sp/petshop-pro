import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export function QRGenerator() {
  const [url, setUrl] = useState(window.location.href);

  const refreshQR = () => {
    setUrl(window.location.href);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">QR Code</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Compartir Página</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-4">
          <QRCodeSVG value={url} size={200} />
          <p className="text-sm text-gray-500 text-center break-all">{url}</p>
          <Button onClick={refreshQR} size="sm">Actualizar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
