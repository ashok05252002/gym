import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import AdminDashboard from './pages/AdminDashboard';
import UserManagementPage from './pages/UserManagementPage';
import UserProfilePage from './pages/UserProfilePage';
import PlanManagementPage from './pages/PlanManagementPage';
import DeviceManagementPage from './pages/DeviceManagementPage';
import ReportsPage from './pages/ReportsPage';
import NotificationsPage from './pages/NotificationsPage';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import EnquiryManagementPage from './pages/EnquiryManagementPage';
import ReceptionistMemberProfilePage from './pages/ReceptionistMemberProfilePage';
import PlanSessionManagementPage from './pages/PlanSessionManagementPage';
import PaymentManagementPage from './pages/PaymentManagementPage';
import MemberCheckInPage from './pages/MemberCheckInPage';
import ReceptionistReportsPage from './pages/ReceptionistReportsPage';
import ReceptionistNotificationsPage from './pages/ReceptionistNotificationsPage';

function App() {
    return (
        <>
            <Toaster 
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#333',
                        color: '#fff',
                    },
                    success: {
                        style: {
                            background: '#00C853',
                        },
                    },
                    error: {
                        style: {
                            background: '#FF3B30',
                        },
                    },
                }}
            />
            <Router>
                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/login" element={<LoginPage />} />

                    {/* Admin Routes */}
                    <Route path="/admin" element={<DashboardLayout userRole="Admin" />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="users" element={<UserManagementPage />} />
                        <Route path="users/:userId" element={<UserProfilePage />} />
                        <Route path="plans" element={<PlanManagementPage />} />
                        <Route path="devices" element={<DeviceManagementPage />} />
                        <Route path="reports" element={<ReportsPage />} />
                        <Route path="notifications" element={<NotificationsPage />} />
                    </Route>

                    {/* Receptionist Routes */}
                    <Route path="/receptionist" element={<DashboardLayout userRole="Receptionist" />}>
                         <Route index element={<Navigate to="dashboard" replace />} />
                         <Route path="dashboard" element={<ReceptionistDashboard />} />
                         <Route path="enquiries" element={<EnquiryManagementPage />} />
                         <Route path="members/:memberId" element={<ReceptionistMemberProfilePage />} />
                         <Route path="check-in" element={<MemberCheckInPage />} />
                         <Route path="schedule" element={<PlanSessionManagementPage />} />
                         <Route path="payments" element={<PaymentManagementPage />} />
                         <Route path="reports" element={<ReceptionistReportsPage />} />
                         <Route path="notifications" element={<ReceptionistNotificationsPage />} />
                    </Route>
                    
                    {/* Fallback Route */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </Router>
        </>
    );
}

export default App;
