import { ThemeSelector } from '@librechat/client';
import { TStartupConfig } from 'librechat-data-provider';
import { ErrorMessage } from '~/components/Auth/ErrorMessage';
import { TranslationKeys, useLocalize } from '~/hooks';
import SocialLoginRender from './SocialLoginRender';
import { BlinkAnimation } from './BlinkAnimation';
import { Banner } from '../Banners';
import Footer from './Footer';

function AuthLayout({
  children,
  header,
  isFetching,
  startupConfig,
  startupConfigError,
  pathname,
  error,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
  isFetching: boolean;
  startupConfig: TStartupConfig | null | undefined;
  startupConfigError: unknown | null | undefined;
  pathname: string;
  error: TranslationKeys | null;
}) {
  const localize = useLocalize();

  const hasStartupConfigError = startupConfigError !== null && startupConfigError !== undefined;
  const isLoginPage = pathname.includes('login') && !pathname.includes('2fa');

  const DisplayError = () => {
    if (hasStartupConfigError) {
      return (
        <div className="mx-auto sm:max-w-sm">
          <ErrorMessage>{localize('com_auth_error_login_server')}</ErrorMessage>
        </div>
      );
    } else if (error === 'com_auth_error_invalid_reset_token') {
      return (
        <div className="mx-auto sm:max-w-sm">
          <ErrorMessage>
            {localize('com_auth_error_invalid_reset_token')}{' '}
            <a className="font-semibold text-[#E87722] hover:underline" href="/forgot-password">
              {localize('com_auth_click_here')}
            </a>{' '}
            {localize('com_auth_to_try_again')}
          </ErrorMessage>
        </div>
      );
    } else if (error != null && error) {
      return (
        <div className="mx-auto sm:max-w-sm">
          <ErrorMessage>{localize(error)}</ErrorMessage>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="font-auth relative flex h-screen min-h-0 flex-col bg-[#faf6ef] text-[#2f2618] dark:bg-[#0a0a0a] dark:text-[#e8e8e8]">
      <Banner />

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Left panel — brand hero (desktop only) */}
        <aside className="relative hidden min-h-0 flex-col justify-center overflow-hidden px-12 py-16 lg:flex lg:w-[55%] xl:px-20">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 20% 55%, rgba(232,119,34,0.045) 0%, transparent 60%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-lg">
            <BlinkAnimation active={isFetching}>
              <div className="mb-8 select-none">
                <h1 className="font-display text-[2.5rem] leading-none tracking-tight text-[#2f2618] dark:text-white">
                  Princeton Intelligence
                </h1>
              </div>
            </BlinkAnimation>

            <p className="font-display text-[2.75rem] leading-[1.15] tracking-tight text-[#2f2618] dark:text-[#f0f0f0]">
              Ask anything about Princeton
            </p>

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#8a7560] dark:text-[#999]">
              Your Princeton AI assistant for academics, campus life, deadlines, and university
              resources.
            </p>

            <p className="mt-10 flex items-center gap-2 text-xs tracking-wide text-[#a8947d] dark:text-[#555]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#E87722]"
                aria-hidden="true"
              />
              Princeton University accounts only
            </p>
          </div>
        </aside>

        {/* Right panel — sign-in */}
        <main className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-12 lg:w-[45%] lg:px-12">
          {/* Mobile brand (below lg) */}
          <div className="mb-8 block select-none text-center lg:hidden">
            <BlinkAnimation active={isFetching}>
              <h1 className="font-display text-3xl tracking-tight text-[#2f2618] dark:text-white">
                Princeton Intelligence
              </h1>
              <p className="mt-2 text-sm text-[#8a7560] dark:text-[#999]">
                Ask anything about Princeton
              </p>
            </BlinkAnimation>
          </div>

          <DisplayError />

          <div className="w-full max-w-[440px]">
            {!hasStartupConfigError && !isFetching && header && (
              <h2
                className="font-display mb-3 text-center text-2xl tracking-tight text-[#2f2618] dark:text-[#f0f0f0]"
                style={{ userSelect: 'none' }}
              >
                {header}
              </h2>
            )}
            {isLoginPage && !hasStartupConfigError && !isFetching && (
              <p className="mb-6 text-center text-sm text-[#8a7560] dark:text-[#888]">
                Use your Princeton Google account to access Princeton Intelligence.
              </p>
            )}
            {children}
            {!pathname.includes('2fa') &&
              (pathname.includes('login') || pathname.includes('register')) && (
                <SocialLoginRender startupConfig={startupConfig} />
              )}
          </div>

          <div className="mt-6">
            <ThemeSelector />
          </div>
        </main>
      </div>

      <Footer startupConfig={startupConfig} />
    </div>
  );
}

export default AuthLayout;
