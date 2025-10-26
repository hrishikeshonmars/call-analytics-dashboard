
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import CallDurationChart from './components/CallDurationChart';
import SadPathChart from './components/SadPathChart';
import EditDataModal from './components/EditDataModal';
import { SadPathDataPoint } from './types';
import { getChartData, saveChartData } from './services/supabaseClient';

const initialSadPathData: SadPathDataPoint[] = [
    { name: 'User refused to confirm identity', value: 300, fill: '#8884d8' },
    { name: 'Caller Identification', value: 250, fill: '#83a6ed' },
    { name: 'Incorrect caller identity', value: 180, fill: '#8dd1e1' },
    { name: 'Unsupported Language', value: 150, fill: '#82ca9d' },
    { name: 'Assistant did not speak Spanish', value: 100, fill: '#a4de6c' },
    { name: 'Assistant did not speak French', value: 120, fill: '#d0ed57' },
    { name: 'Customer Hostility', value: 80, fill: '#ffc658' },
    { name: 'Verbal Aggression', value: 50, fill: '#ff8042' },
];


const App: React.FC = () => {
    const [sadPathData, setSadPathData] = useState<SadPathDataPoint[]>(initialSadPathData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [hasCheckedStorage, setHasCheckedStorage] = useState(false);

    useEffect(() => {
        const storedEmail = localStorage.getItem('callCenterUserEmail');
        if (storedEmail) {
            setUserEmail(storedEmail);
        }
        setHasCheckedStorage(true);
    }, []);
    
    const fetchUserData = useCallback(async (email: string) => {
        setIsLoading(true);
        const data = await getChartData(email);
        if (data) {
            // Ensure fetched data has colors if they aren't stored
            const coloredData = data.map((item, index) => ({
                ...item,
                fill: item.fill || initialSadPathData[index]?.fill || '#8884d8',
            }));
            setSadPathData(coloredData);
            alert(`Welcome back, ${email}! We've loaded your saved data.`);
        } else {
             // User exists but has no data, or there was an error. Reset to default.
             setSadPathData(initialSadPathData);
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        if (userEmail && hasCheckedStorage) {
            fetchUserData(userEmail);
        }
    }, [userEmail, hasCheckedStorage, fetchUserData]);

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSaveData = async (email: string, data: SadPathDataPoint[]) => {
        setIsLoading(true);
        try {
            await saveChartData(email, data);
            setUserEmail(email);
            localStorage.setItem('callCenterUserEmail', email);
            setSadPathData(data);
            handleCloseModal();
            alert('Your data has been saved successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to save data. Please check the console for details.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="lg:col-span-2">
                        <CallDurationChart />
                    </div>
                    <div className="lg:col-span-2 relative">
                        <SadPathChart data={sadPathData} />
                        <div className="absolute top-6 right-6">
                            <button
                                onClick={handleOpenModal}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Edit Data
                            </button>
                        </div>
                    </div>
                </div>
            </main>
            <EditDataModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveData}
                initialData={sadPathData}
                initialEmail={userEmail}
                isLoading={isLoading}
            />
        </div>
    );
};

export default App;
   