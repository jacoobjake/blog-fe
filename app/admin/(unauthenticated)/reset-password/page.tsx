import { AuthCard, AuthLink, ResetPasswordForm } from "@/components/forms/auth";

type ResetPasswordPageProps = {
  searchParams: Promise<{
    email?: string;
    token?: string;
  }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { email = "", token = "" } = await searchParams;

  if (!email || !token) {
    return (
      <AuthCard
        title="Invalid reset link"
        description="This password reset link is missing required information. Request a new link from the forgot password page."
      >
        <AuthLink href="/admin/forgot-password">Request a new link</AuthLink>
      </AuthCard>
    );
  }

  return <ResetPasswordForm email={email} token={token} />;
}
