"use client";

import { MessageSquareText } from "lucide-react";
import { ContactForm } from "@/src/components/contact-form";
import { Dialog, DialogPanel } from "@/src/components/ui/dialog";

export function PropertyContact({ title }: { title: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="btn btn-primary"><MessageSquareText size={18} /> Zapytaj o ofertę</Dialog.Trigger>
      <DialogPanel title="Zapytaj o ofertę" description="Możesz wypróbować formularz kontaktowy w wersji demo.">
        <ContactForm subject={title} />
      </DialogPanel>
    </Dialog.Root>
  );
}
