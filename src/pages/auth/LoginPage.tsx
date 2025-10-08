import React from 'react';
import AuthLayout from '@/components/AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link } from 'react-router-dom';

const LoginPage: React.FC = () => {
  return (
    <AuthLayout title="Login" description="Enter your credentials to access your account.">
      <form className="space-y-4">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="m@example.com" required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" required />
        </div>
        <Button type="submit" className="w-full">
          Login
        </Button>
        <div className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link to="/register" className="underline">
            Register
          </Link>
        </div>
        <div className="text-center text-sm text-muted-foreground">
          <Link to="/forgot-password" className="underline">
            Forgot Password?
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;