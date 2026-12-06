import { Bot, Sparkles } from 'lucide-react';
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import { aiSuggestions } from '@/data/dummyData';

export default function Assistant() {
  return (
    <div>
      <PageHeader
        title="AI Recovery Assistant"
        subtitle="Smart suggestions to help you prioritize and recover overdue payments."
      />

      <Card className="flex items-center gap-4 border-dashed p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <Bot className="h-6 w-6" />
        </div>
        <p className="text-sm text-slate-600">
          The assistant will analyze your accounts receivable data and recommend
          the best next action for each overdue account. AI integration is coming
          soon &mdash; the suggestions below are placeholders.
        </p>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {aiSuggestions.map((suggestion) => (
          <Card key={suggestion.title} className="p-5 transition-shadow hover:shadow-md">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary-600" />
              <h3 className="text-sm font-semibold text-slate-900">
                {suggestion.title}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {suggestion.description}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
