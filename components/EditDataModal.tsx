
import React, { useState, useEffect } from 'react';
import { SadPathDataPoint } from '../types';

interface EditDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (email: string, data: SadPathDataPoint[]) => Promise<void>;
  initialData: SadPathDataPoint[];
  initialEmail: string | null;
  isLoading: boolean;
}

const EditDataModal: React.FC<EditDataModalProps> = ({ isOpen, onClose, onSave, initialData, initialEmail, isLoading }) => {
  const [email, setEmail] = useState(initialEmail || '');
  const [data, setData] = useState<SadPathDataPoint[]>(initialData);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);
  
  useEffect(() => {
    setEmail(initialEmail || '');
  }, [initialEmail]);

  if (!isOpen) return null;

  const handleValueChange = (index: number, value: string) => {
    const newValue = parseInt(value, 10);
    if (!isNaN(newValue) && newValue >= 0) {
      const updatedData = [...data];
      updatedData[index] = { ...updatedData[index], value: newValue };
      setData(updatedData);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onSave(email, data);
    } else {
      alert('Please enter your email address.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-full overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center pb-3 border-b">
            <h3 className="text-2xl font-semibold text-gray-800">Edit Sad Path Data</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email to save your data"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            <div className="space-y-4">
                <p className="font-medium text-gray-700">Analytics Values:</p>
              {data.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <label htmlFor={item.name} className="text-gray-600">{item.name}</label>
                  <input
                    type="number"
                    id={item.name}
                    value={item.value}
                    onChange={(e) => handleValueChange(index, e.target.value)}
                    min="0"
                    className="w-24 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-4 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 mr-2 disabled:opacity-50"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:bg-indigo-400 flex items-center"
                disabled={isLoading}
              >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving...
                    </>
                ) : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditDataModal;
   