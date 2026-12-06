import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';

export default function Settings() {
  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Configure your workspace. These options are placeholders for now."
      />

      <div className="max-w-2xl space-y-6">
        <Card className="p-6">
          <h2 className="text-base font-semibold text-slate-900">Profile</h2>
          <p className="mt-1 text-sm text-slate-500">
            Your name, email, and role will be editable here once accounts are
            enabled.
          </p>
          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Full name
              </label>
              <input
                id="name"
                type="text"
                defaultValue="Sarah Chen"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                defaultValue="sarah.chen@company.com"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-base font-semibold text-slate-900">Preferences</h2>
          <p className="mt-1 text-sm text-slate-500">
            Reminder schedules, escalation rules, and notification settings will
            live here.
          </p>
        </Card>
      </div>
    </div>
  );
}
