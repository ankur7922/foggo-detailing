"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

import { useToast } from '@/components/ui/use-toast';
import { 
  Car, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Check,
  Menu,
  X,
  Shield,
  Zap,
  Wind
} from 'lucide-react';

import { format, addDays } from 'date-fns';

// Types for TypeScript safety
interface BookingData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  vehicleType: string;
  message: string;
}

interface Service {
  value: string;
  label: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
}

interface AddOnService {
  name: string;
  price: string;
  description: string;
}

// Simulate email sending (replace with real EmailJS when deployed)
const simulateEmailSending = async (templateParams: any) => {
  // In production, you would install @emailjs/browser and use:
  // const result = await simulateEmailSending(templateParams);
  
  console.log('Email would be sent with data:', templateParams);
  return { status: 200 };
};

const FoggCarDetailingWebsite: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [showBookingDialog, setShowBookingDialog] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingData, setBookingData] = useState<BookingData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    vehicleType: '',
    message: ''
  });

  const { toast } = useToast();

  // Note: EmailJS initialization removed for demo (install @emailjs/browser for production)
  useEffect(() => {
    console.log('Component mounted - EmailJS would be initialized here');
  }, []);

  const handleInputChange = (field: keyof BookingData, value: string): void => {
    setBookingData(prev => ({ ...prev, [field]: value }));
  };

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validation
    if (!bookingData.name || !bookingData.email || !bookingData.phone || 
        !bookingData.service || !bookingData.date || !bookingData.time || !bookingData.vehicleType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      if (!serviceId || !templateId) {
        throw new Error('EmailJS configuration missing');
      }

      const templateParams = {
        name: bookingData.name,
        email: bookingData.email,
        phone: bookingData.phone,
        service: bookingData.service,
        date: bookingData.date,
        time: bookingData.time,
        vehicleType: bookingData.vehicleType,
        message: bookingData.message || 'No additional message provided.'
      };

      const result = await emailjs.send(serviceId, templateId, templateParams);

      if (result.status === 200) {
        toast({
          title: "Booking Submitted Successfully!",
          description: "We'll contact you within 24 hours to confirm your appointment.",
        });
        
        setShowBookingDialog(false);
        setBookingData({
          name: '',
          email: '',
          phone: '',
          service: '',
          date: '',
          time: '',
          vehicleType: '',
          message: ''
        });
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Email error:', error);
      toast({
        title: "Booking Failed",
        description: "Please try again or call us at (672) 324-2054.",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  const getMinDate = (): string => {
    return format(addDays(new Date(), 1), 'yyyy-MM-dd');
  };

  // Data for services and options
  const timeSlots: string[] = [
    '8:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM', 
    '12:00 PM - 2:00 PM',
    '2:00 PM - 4:00 PM',
    '4:00 PM - 6:00 PM'
  ];

  const vehicleTypes: string[] = ['Sedan', 'SUV', 'Truck', 'Coupe', 'Hatchback', 'Van', 'Other'];

  const services: Service[] = [
    {
      value: 'exterior',
      label: 'Exterior Only Package',
      price: '$100-120',
      duration: '1-2 hours',
      description: 'Clean, shiny, contaminant-free exterior',
      features: [
        'Pre-rinse to remove loose dirt',
        'Foam/soap application with car shampoo',
        'Wheel & tire deep cleaning',
        'Microfiber drying to prevent water spots',
        'Door jambs & window cleaning',
        'Optional clay bar treatment'
      ]
    },
    {
      value: 'interior',
      label: 'Interior Only Package',
      price: '$100-130',
      duration: '1-1.5 hours',
      description: 'Clean, fresh interior with no dust or debris',
      features: [
        'Complete trash & mat removal',
        'Deep vacuum with crevice tools',
        'Dashboard & console cleaning',
        'Leather conditioning (if applicable)',
        'Stain spot cleaning treatment',
        'Interior glass cleaning & deodorizing'
      ]
    },
    {
      value: 'complete',
      label: 'Complete Detail',
      price: '$190',
      duration: '2-3 hours',
      description: 'Full inside & out refresh',
      features: [
        'All exterior package services',
        'All interior package services',
        'Paint protection application',
        'Wax or sealant finish',
        'Premium buffing & polishing'
      ]
    }
  ];

  const addOnServices: AddOnService[] = [
    {
      name: "Clay Bar & Polish",
      price: "$25-40",
      description: "Deep paint decontamination and shine enhancement"
    },
    {
      name: "Wax or Paint Sealant",
      price: "$20-35",
      description: "Long-lasting paint protection and glossy finish"
    },
    {
      name: "Pet Hair Removal",
      price: "$15-25",
      description: "Specialized removal of stubborn pet hair"
    },
    {
      name: "Odor/Ozone Treatment",
      price: "$30-50",
      description: "Professional odor elimination treatment"
    },
    {
      name: "Headlight Restoration",
      price: "$40-60",
      description: "Restore clarity to cloudy headlights"
    },
    {
      name: "Leather/Fabric Treatment",
      price: "$25-40",
      description: "Protection and conditioning for seats"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ...existing code... (UI and logic as provided) */}
    </div>
  );
};

export default FoggCarDetailingWebsite;
