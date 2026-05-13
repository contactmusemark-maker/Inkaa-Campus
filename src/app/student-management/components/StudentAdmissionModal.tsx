'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, CheckCircle, ChevronRight, ChevronLeft, User, BookOpen, Users, Heart } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/components/ui/Modal';
import Icon from '@/components/ui/AppIcon';


interface AdmissionFormData {
  // Step 1 — Personal Info
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  nationality: string;
  religion: string;
  category: string;
  aadharNo: string;
  address: string;
  city: string;
  pincode: string;
  // Step 2 — Academic Info
  admissionClass: string;
  section: string;
  admissionType: string;
  previousSchool: string;
  previousClass: string;
  tcNo: string;
  medium: string;
  // Step 3 — Parent / Guardian
  fatherName: string;
  fatherOccupation: string;
  fatherPhone: string;
  fatherEmail: string;
  motherName: string;
  motherOccupation: string;
  motherPhone: string;
  emergencyContact: string;
  // Step 4 — Transport & Medical
  transport: string;
  busRoute: string;
  pickupPoint: string;
  hostel: string;
  medicalCondition: string;
  allergies: string;
  doctorName: string;
  doctorPhone: string;
}

interface StudentAdmissionModalProps {
  open: boolean;
  onClose: () => void;
}

const steps = [
  { id: 'step-personal', label: 'Personal Info', icon: User },
  { id: 'step-academic', label: 'Academic', icon: BookOpen },
  { id: 'step-parent', label: 'Parent / Guardian', icon: Users },
  { id: 'step-medical', label: 'Transport & Medical', icon: Heart },
];

export default function StudentAdmissionModal({ open, onClose }: StudentAdmissionModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<AdmissionFormData>({ mode: 'onBlur' });

  const stepFields: (keyof AdmissionFormData)[][] = [
    ['firstName', 'lastName', 'dob', 'gender', 'bloodGroup', 'address', 'city', 'pincode'],
    ['admissionClass', 'section', 'admissionType', 'medium'],
    ['fatherName', 'fatherPhone', 'motherName', 'emergencyContact'],
    [],
  ];

  const goNext = async () => {
    const valid = await trigger(stepFields[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goPrev = () => setCurrentStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: AdmissionFormData) => {
    setSubmitting(true);
    // BACKEND INTEGRATION POINT: POST /api/students/admit with full admission data
    await new Promise((r) => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
    toast.success(`New admission: ${data.firstName} ${data.lastName} admitted to Grade ${data.admissionClass}-${data.section}`);
    setTimeout(() => {
      setSubmitted(false);
      setCurrentStep(0);
      onClose();
    }, 2000);
  };

  const handleClose = () => {
    setCurrentStep(0);
    setSubmitted(false);
    onClose();
  };

  if (submitted) {
    return (
      <Modal open={open} onClose={handleClose} title="Admission Complete" size="md">
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle size={32} className="text-green-600" />
          </div>
          <h3 className="text-xl font-700 text-foreground mb-2">Student Admitted!</h3>
          <p className="text-sm text-muted-foreground">
            Roll number has been auto-generated and login credentials sent to parent&apos;s email.
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="New Student Admission"
      subtitle="Complete all sections to register a new student"
      size="2xl"
      footer={
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentStep === 0}
            className="btn-secondary flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={15} />
            Previous
          </button>
          <span className="text-xs text-muted-foreground font-mono-data">
            Step {currentStep + 1} of {steps.length}
          </span>
          {currentStep < steps.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="btn-primary flex items-center gap-1.5"
            >
              Next
              <ChevronRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit(onSubmit)}
              disabled={submitting}
              className="btn-primary flex items-center gap-1.5"
              style={{ minWidth: '160px' }}
            >
              {submitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Admitting...
                </>
              ) : (
                <>
                  <CheckCircle size={15} />
                  Complete Admission
                </>
              )}
            </button>
          )}
        </div>
      }
    >
      {/* Step progress */}
      <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-1">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isDone = index < currentStep;
          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                <div className={`
                  w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200
                  ${isDone ? 'bg-green-500 text-white' : isActive ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}
                `}>
                  {isDone ? <CheckCircle size={16} /> : <Icon size={16} />}
                </div>
                <span className={`text-[10px] font-500 whitespace-nowrap ${isActive ? 'text-primary' : isDone ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-1 rounded-full transition-colors duration-300 min-w-[20px] ${index < currentStep ? 'bg-green-400' : 'bg-border'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step content */}
      <div className="animate-fade-in">
        {currentStep === 0 && (
          <PersonalInfoStep register={register} errors={errors} />
        )}
        {currentStep === 1 && (
          <AcademicInfoStep register={register} errors={errors} />
        )}
        {currentStep === 2 && (
          <ParentInfoStep register={register} errors={errors} />
        )}
        {currentStep === 3 && (
          <TransportMedicalStep register={register} />
        )}
      </div>
    </Modal>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1.5">{message}</p>;
}

function FormField({ label, helper, required, error, children }: {
  label: string;
  helper?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-500 text-foreground mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {helper && <p className="text-xs text-muted-foreground mb-1.5">{helper}</p>}
      {children}
      <FieldError message={error} />
    </div>
  );
}

function PersonalInfoStep({ register, errors }: { register: ReturnType<typeof useForm<AdmissionFormData>>['register']; errors: ReturnType<typeof useForm<AdmissionFormData>>['formState']['errors'] }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="First Name" required error={errors.firstName?.message}>
            <input type="text" placeholder="e.g. Aarav" className={`input-base ${errors.firstName ? 'input-error' : ''}`}
              {...register('firstName', { required: 'First name is required' })} />
          </FormField>
          <FormField label="Last Name" required error={errors.lastName?.message}>
            <input type="text" placeholder="e.g. Sharma" className={`input-base ${errors.lastName ? 'input-error' : ''}`}
              {...register('lastName', { required: 'Last name is required' })} />
          </FormField>
          <FormField label="Date of Birth" required error={errors.dob?.message}>
            <input type="date" className={`input-base ${errors.dob ? 'input-error' : ''}`}
              {...register('dob', { required: 'Date of birth is required' })} />
          </FormField>
          <FormField label="Gender" required error={errors.gender?.message}>
            <select className={`input-base ${errors.gender ? 'input-error' : ''}`}
              {...register('gender', { required: 'Gender is required' })} defaultValue="">
              <option value="" disabled>Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </FormField>
          <FormField label="Blood Group">
            <select className="input-base" {...register('bloodGroup')} defaultValue="">
              <option value="">Select blood group</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                <option key={`bg-${bg}`} value={bg}>{bg}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Nationality">
            <input type="text" placeholder="e.g. Indian" defaultValue="Indian" className="input-base" {...register('nationality')} />
          </FormField>
          <FormField label="Religion">
            <select className="input-base" {...register('religion')} defaultValue="">
              <option value="">Select religion</option>
              {['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other'].map((r) => (
                <option key={`rel-${r}`} value={r}>{r}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Category">
            <select className="input-base" {...register('category')} defaultValue="">
              <option value="">Select category</option>
              {['General', 'OBC', 'SC', 'ST', 'EWS'].map((c) => (
                <option key={`cat-${c}`} value={c}>{c}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Aadhar Number" helper="12-digit Aadhar card number">
            <input type="text" placeholder="XXXX XXXX XXXX" maxLength={14} className="input-base font-mono-data" {...register('aadharNo')} />
          </FormField>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Address Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Full Address" required error={errors.address?.message} >
            <input type="text" placeholder="House no., Street, Area" className={`input-base ${errors.address ? 'input-error' : ''}`}
              {...register('address', { required: 'Address is required' })} />
          </FormField>
          <FormField label="City / Town" required error={errors.city?.message}>
            <input type="text" placeholder="e.g. Bangalore" className={`input-base ${errors.city ? 'input-error' : ''}`}
              {...register('city', { required: 'City is required' })} />
          </FormField>
          <FormField label="PIN Code" error={errors.pincode?.message}>
            <input type="text" placeholder="e.g. 560001" maxLength={6} className={`input-base font-mono-data ${errors.pincode ? 'input-error' : ''}`}
              {...register('pincode', { pattern: { value: /^\d{6}$/, message: 'Enter a valid 6-digit PIN code' } })} />
          </FormField>
        </div>
      </div>
    </div>
  );
}

function AcademicInfoStep({ register, errors }: { register: ReturnType<typeof useForm<AdmissionFormData>>['register']; errors: ReturnType<typeof useForm<AdmissionFormData>>['formState']['errors'] }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Academic Placement</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Admission to Grade" required error={errors.admissionClass?.message}>
            <select className={`input-base ${errors.admissionClass ? 'input-error' : ''}`}
              {...register('admissionClass', { required: 'Grade is required' })} defaultValue="">
              <option value="" disabled>Select grade</option>
              {['1','2','3','4','5','6','7','8','9','10','11','12'].map((g) => (
                <option key={`grade-${g}`} value={g}>Grade {g}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Section" required error={errors.section?.message}>
            <select className={`input-base ${errors.section ? 'input-error' : ''}`}
              {...register('section', { required: 'Section is required' })} defaultValue="">
              <option value="" disabled>Select section</option>
              {['A','B','C','D','E'].map((s) => (
                <option key={`sec-${s}`} value={s}>Section {s}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Admission Type" required error={errors.admissionType?.message}>
            <select className={`input-base ${errors.admissionType ? 'input-error' : ''}`}
              {...register('admissionType', { required: 'Admission type is required' })} defaultValue="">
              <option value="" disabled>Select type</option>
              <option value="New">New Admission</option>
              <option value="Transfer">Transfer from Another School</option>
              <option value="Lateral">Lateral Entry</option>
              <option value="RTE">RTE (Right to Education)</option>
            </select>
          </FormField>
          <FormField label="Medium of Instruction">
            <select className="input-base" {...register('medium')} defaultValue="English">
              <option value="English">English Medium</option>
              <option value="Kannada">Kannada Medium</option>
              <option value="Hindi">Hindi Medium</option>
            </select>
          </FormField>
          <FormField label="Previous School Name" helper="Leave blank for new admissions (Grade 1)">
            <input type="text" placeholder="e.g. Delhi Public School, Hebbal" className="input-base" {...register('previousSchool')} />
          </FormField>
          <FormField label="Previous Class Passed">
            <select className="input-base" {...register('previousClass')} defaultValue="">
              <option value="">N/A (New Admission)</option>
              {['1','2','3','4','5','6','7','8','9','10','11'].map((g) => (
                <option key={`prev-grade-${g}`} value={g}>Grade {g}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Transfer Certificate No." helper="Required for transfer admissions">
            <input type="text" placeholder="e.g. TC/2025/DPS/1234" className="input-base font-mono-data" {...register('tcNo')} />
          </FormField>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
        <p className="text-xs font-600 text-blue-700 mb-1">Auto-Generated on Submission</p>
        <p className="text-xs text-blue-600">
          Roll number, student ID, login credentials, and fee structure will be automatically assigned based on the grade and section selected above.
        </p>
      </div>
    </div>
  );
}

function ParentInfoStep({ register, errors }: { register: ReturnType<typeof useForm<AdmissionFormData>>['register']; errors: ReturnType<typeof useForm<AdmissionFormData>>['formState']['errors'] }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Father&apos;s Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Father's Full Name" required error={errors.fatherName?.message}>
            <input type="text" placeholder="e.g. Rajesh Sharma" className={`input-base ${errors.fatherName ? 'input-error' : ''}`}
              {...register('fatherName', { required: "Father's name is required" })} />
          </FormField>
          <FormField label="Occupation">
            <input type="text" placeholder="e.g. Software Engineer" className="input-base" {...register('fatherOccupation')} />
          </FormField>
          <FormField label="Mobile Number" required error={errors.fatherPhone?.message}>
            <input type="tel" placeholder="+91 98765 43210" className={`input-base font-mono-data ${errors.fatherPhone ? 'input-error' : ''}`}
              {...register('fatherPhone', {
                required: 'Father mobile is required',
                pattern: { value: /^[0-9+\s-]{10,14}$/, message: 'Invalid mobile number' },
              })} />
          </FormField>
          <FormField label="Email Address" helper="Parent portal login will be created with this email">
            <input type="email" placeholder="father@email.com" className="input-base" {...register('fatherEmail')} />
          </FormField>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Mother&apos;s Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Mother's Full Name" required error={errors.motherName?.message}>
            <input type="text" placeholder="e.g. Priya Sharma" className={`input-base ${errors.motherName ? 'input-error' : ''}`}
              {...register('motherName', { required: "Mother's name is required" })} />
          </FormField>
          <FormField label="Occupation">
            <input type="text" placeholder="e.g. Teacher" className="input-base" {...register('motherOccupation')} />
          </FormField>
          <FormField label="Mobile Number">
            <input type="tel" placeholder="+91 87654 32109" className="input-base font-mono-data" {...register('motherPhone')} />
          </FormField>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Emergency Contact</h3>
        <FormField label="Emergency Contact Number" required error={errors.emergencyContact?.message} helper="Person to contact in case of emergency at school">
          <input type="tel" placeholder="+91 99999 00000" className={`input-base font-mono-data ${errors.emergencyContact ? 'input-error' : ''}`}
            {...register('emergencyContact', { required: 'Emergency contact is required' })} />
        </FormField>
      </div>
    </div>
  );
}

function TransportMedicalStep({ register }: { register: ReturnType<typeof useForm<AdmissionFormData>>['register'] }) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Transport Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="School Transport Required">
            <select className="input-base" {...register('transport')} defaultValue="No">
              <option value="No">No — Student will self-commute</option>
              <option value="Yes">Yes — School bus required</option>
            </select>
          </FormField>
          <FormField label="Bus Route" helper="Only if school transport is selected">
            <select className="input-base" {...register('busRoute')} defaultValue="">
              <option value="">Select bus route</option>
              <option value="route-1">Route 1 — Koramangala → School</option>
              <option value="route-2">Route 2 — Indiranagar → School</option>
              <option value="route-3">Route 3 — Whitefield → School</option>
              <option value="route-4">Route 4 — Electronic City → School</option>
              <option value="route-5">Route 5 — Jayanagar → School</option>
            </select>
          </FormField>
          <FormField label="Pickup Point">
            <input type="text" placeholder="e.g. MG Road Bus Stop" className="input-base" {...register('pickupPoint')} />
          </FormField>
          <FormField label="Hostel Accommodation">
            <select className="input-base" {...register('hostel')} defaultValue="No">
              <option value="No">No — Day Scholar</option>
              <option value="Yes">Yes — Hostel Boarder</option>
            </select>
          </FormField>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-700 text-foreground mb-4 pb-2 border-b border-border">Medical Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Known Medical Conditions" helper="e.g. Asthma, Diabetes, Epilepsy — leave blank if none">
            <input type="text" placeholder="e.g. Mild asthma" className="input-base" {...register('medicalCondition')} />
          </FormField>
          <FormField label="Allergies" helper="Food, medication, or environmental allergies">
            <input type="text" placeholder="e.g. Penicillin, Peanuts" className="input-base" {...register('allergies')} />
          </FormField>
          <FormField label="Family Doctor Name">
            <input type="text" placeholder="e.g. Dr. Ramesh Kumar" className="input-base" {...register('doctorName')} />
          </FormField>
          <FormField label="Doctor Contact Number">
            <input type="tel" placeholder="+91 98765 00000" className="input-base font-mono-data" {...register('doctorPhone')} />
          </FormField>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
        <p className="text-xs font-600 text-amber-700 mb-1">Review Before Submitting</p>
        <p className="text-xs text-amber-600">
          Please verify all details before completing the admission. A confirmation SMS and email will be sent to the parent&apos;s registered mobile and email. Roll number and student ID card will be generated immediately.
        </p>
      </div>
    </div>
  );
}
