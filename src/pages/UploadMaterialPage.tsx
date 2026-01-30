import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { FileUpload } from '../components/ui/FileUpload';
import { Card, CardBody, CardHeader, CardFooter } from '../components/ui/Card';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
export function UploadMaterialPage() {
  const { navigateTo, addMaterial } = useApp();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // Form State
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState('');
  const [description, setDescription] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title || !subject || !level) return;
    setIsLoading(true);
    // Simulate upload delay
    setTimeout(() => {
      addMaterial({
        id: `m${Date.now()}`,
        title,
        subject,
        level,
        description,
        uploadDate: new Date().toISOString().split('T')[0],
        fileName: file.name,
        fileType: file.name.endsWith('pdf') ? 'pdf' : 'doc'
      });
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardBody className="py-12">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Upload Successful!
            </h2>
            <p className="text-slate-500 mb-8">
              Your material has been processed and is ready for exam creation.
            </p>
            <div className="space-y-3">
              <Button fullWidth onClick={() => navigateTo('create-exam')}>
                Create Exam Now
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => navigateTo('dashboard')}>

                Back to Dashboard
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>);

  }
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigateTo('dashboard')}
          className="flex items-center text-slate-500 hover:text-slate-900 mb-6 transition-colors">

          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Upload Learning Material
          </h1>
          <p className="text-slate-500 mt-2">
            Add your study documents to generate questions.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-900">
                Material Details
              </h2>
            </CardHeader>
            <CardBody className="space-y-6">
              <FileUpload
                label="Document (PDF, DOC, TXT)"
                onFileSelect={setFile} />


              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Material Title"
                  placeholder="e.g. Biology Chapter 1"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required />

                <Input
                  label="Subject / Course"
                  placeholder="e.g. Biology"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required />

              </div>

              <Select
                label="Level"
                options={[
                {
                  value: 'Beginner',
                  label: 'Beginner'
                },
                {
                  value: 'Intermediate',
                  label: 'Intermediate'
                },
                {
                  value: 'Advanced',
                  label: 'Advanced'
                },
                {
                  value: '100L',
                  label: '100L (Freshman)'
                },
                {
                  value: '200L',
                  label: '200L (Sophomore)'
                },
                {
                  value: '300L',
                  label: '300L (Junior)'
                },
                {
                  value: '400L',
                  label: '400L (Senior)'
                }]
                }
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                required />


              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Description (Optional)
                </label>
                <textarea
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                  placeholder="Add some notes about this material..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)} />

              </div>
            </CardBody>
            <CardFooter className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigateTo('dashboard')}>

                Cancel
              </Button>
              <Button type="submit" isLoading={isLoading} disabled={!file}>
                Upload Material
              </Button>
            </CardFooter>
          </Card>
        </form>
      </div>
    </div>);

}