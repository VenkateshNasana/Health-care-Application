
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../src/context/AuthContext';
import { ThemeProvider } from '../src/context/ThemeContext';
import LoginPage from '../src/pages/auth/LoginPage';
import RegisterPage from '../src/pages/auth/RegisterPage';
import PatientDashboard from '../src/pages/patient/PatientDashboard';
import DoctorDashboard from '../src/pages/doctor/DoctorDashboard';
import AdminDashboard from '../src/pages/admin/AdminDashboard';
import * as authService from '../src/services/auth';

const renderWithProviders = (ui, options = {}) => {
    return render(
        <BrowserRouter>
            <AuthProvider>
                <ThemeProvider>
                    {ui}
                </ThemeProvider>
            </AuthProvider>
        </BrowserRouter>,
        options
    );
};

describe('Authentication Pages', () => {
    beforeEach(() => {
        vi.resetAllMocks();
        localStorage.clear();
    });

    it('renders login page correctly', () => {
        renderWithProviders(<LoginPage />);
        expect(screen.getByText('Welcome back to CareBridge')).toBeDefined();
        expect(screen.getByLabelText('Email')).toBeDefined();
        expect(screen.getByLabelText('Password')).toBeDefined();
        expect(screen.getByRole('button', { name: 'Sign in' })).toBeDefined();
    });

    it('renders register page correctly', () => {
        renderWithProviders(<RegisterPage />);
        expect(screen.getByText('Join CareBridge')).toBeDefined();
        expect(screen.getByLabelText('Full Name')).toBeDefined();
        expect(screen.getByLabelText('Email')).toBeDefined();
        expect(screen.getByLabelText('Password')).toBeDefined();
    });

    it('shows validation errors on empty submission', async () => {
        renderWithProviders(<LoginPage />);
        const submitButton = screen.getByRole('button', { name: 'Sign in' });
        fireEvent.click(submitButton);
        await waitFor(() => {
            expect(screen.getByText('Email and password are required')).toBeDefined();
        });
    });

    it('calls login service with correct credentials', async () => {
        const mockLogin = vi.spyOn(authService, 'login').mockResolvedValue({
            data: { access: 'mock-token', refresh: 'mock-refresh' }
        });
        renderWithProviders(<LoginPage />);
        
        fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
        fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
        
        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123'
            });
        });
    });
});

describe('Dashboard Pages', () => {
    const mockUser = {
        id: 1,
        email: 'patient@test.com',
        first_name: 'Test',
        last_name: 'Patient',
        role: 'PATIENT',
        avatar: null
    };

    beforeEach(() => {
        localStorage.setItem('carebridge_token', 'mock-token');
        localStorage.setItem('carebridge_user', JSON.stringify(mockUser));
    });

    afterEach(() => {
        localStorage.clear();
    });

    it('renders patient dashboard with user info', async () => {
        renderWithProviders(<PatientDashboard />);
        await waitFor(() => {
            expect(screen.getByText('Welcome back, Test')).toBeDefined();
        });
    });

    it('renders doctor dashboard with stats', async () => {
        renderWithProviders(<DoctorDashboard />);
        await waitFor(() => {
            expect(screen.getByText('Doctor Dashboard')).toBeDefined();
        });
    });

    it('renders admin dashboard with system stats', async () => {
        renderWithProviders(<AdminDashboard />);
        await waitFor(() => {
            expect(screen.getByText('Admin Dashboard')).toBeDefined();
        });
    });
});

describe('Form Validation', () => {
    it('validates email format', () => {
        renderWithProviders(<LoginPage />);
        const emailInput = screen.getByLabelText('Email');
        
        fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
        fireEvent.blur(emailInput);
        
        expect(screen.getByText('Please enter a valid email address')).toBeDefined();
    });

    it('validates password length', () => {
        renderWithProviders(<RegisterPage />);
        const passwordInput = screen.getByLabelText('Password');
        
        fireEvent.change(passwordInput, { target: { value: 'short' } });
        fireEvent.blur(passwordInput);
        
        expect(screen.getByText('Password must be at least 8 characters')).toBeDefined();
    });

    it('validates password match on register', () => {
        renderWithProviders(<RegisterPage />);
        const passwordInput = screen.getByLabelText('Password');
        const confirmPasswordInput = screen.getByLabelText('Confirm Password');
        
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.change(confirmPasswordInput, { target: { value: 'differentpassword' } });
        fireEvent.blur(confirmPasswordInput);
        
        expect(screen.getByText('Passwords do not match')).toBeDefined();
    });
});

describe('Accessibility', () => {
    it('login form has proper labels', () => {
        renderWithProviders(<LoginPage />);
        expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
        expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
    });

    it('buttons are keyboard accessible', () => {
        renderWithProviders(<LoginPage />);
        const button = screen.getByRole('button', { name: 'Sign in' });
        expect(button).not.toHaveAttribute('disabled');
    });

    it('error messages are announced to screen readers', () => {
        renderWithProviders(<LoginPage />);
        const submitButton = screen.getByRole('button', { name: 'Sign in' });
        fireEvent.click(submitButton);
        
        const errorMessage = screen.getByRole('alert');
        expect(errorMessage).toBeDefined();
    });
});

describe('Loading States', () => {
    it('shows loading spinner during form submission', async () => {
        vi.spyOn(authService, 'login').mockImplementation(() => 
            new Promise(resolve => setTimeout(() => resolve({ data: {} }), 100))
        );
        
        renderWithProviders(<LoginPage />);
        fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@test.com' } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } });
        fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
        
        expect(screen.getByTestId('loading-spinner')).toBeDefined();
    });
});

describe('Error States', () => {
    it('displays error message on login failure', async () => {
        vi.spyOn(authService, 'login').mockRejectedValue(new Error('Invalid credentials'));
        
        renderWithProviders(<LoginPage />);
        fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@test.com' } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrongpass' } });
        fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
        
        await waitFor(() => {
            expect(screen.getByText('Invalid credentials')).toBeDefined();
        });
    });
});
