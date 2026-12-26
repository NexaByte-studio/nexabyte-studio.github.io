export interface EnquiryPayload {
  name: string;
  email: string;
  businessName: string;
  projectType: string;
  budgetRange: string;
  description: string;
}

export interface SubmissionResult {
  ok: boolean;
  storedInDatabase: boolean;
  emailSent: boolean;
  errorMessage?: string;
}

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();
const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '').trim();
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY ?? '').trim();

export const backendConfig = {
  hasSupabase: Boolean(SUPABASE_URL && SUPABASE_ANON_KEY),
  hasFormspree: Boolean(FORMSPREE_ENDPOINT),
  hasWeb3Forms: Boolean(WEB3FORMS_KEY),
  get isConfigured(): boolean {
    return this.hasSupabase || this.hasFormspree || this.hasWeb3Forms;
  },
  get summaryLabel(): string {
    const parts: string[] = [];
    if (this.hasSupabase) parts.push('database storage');
    if (this.hasFormspree || this.hasWeb3Forms) parts.push('email notification');
    return parts.join(' & ');
  },
};

async function submitToSupabase(payload: EnquiryPayload): Promise<void> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      business_name: payload.businessName.trim() || null,
      project_type: payload.projectType,
      budget_range: payload.budgetRange,
      description: payload.description.trim(),
      source: 'nexabyte-studio-website',
    }),
  });

  if (!response.ok) {
    throw new Error(`Supabase error (${response.status})`);
  }
}

async function submitToFormspree(payload: EnquiryPayload): Promise<void> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      business_name: payload.businessName.trim() || 'Not specified',
      project_type: payload.projectType,
      budget_range: payload.budgetRange,
      message: payload.description.trim(),
      _subject: `New NexByte Studio Enquiry: ${payload.projectType} — ${payload.name.trim()}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Formspree error (${response.status})`);
  }
}

async function submitToWeb3Forms(payload: EnquiryPayload): Promise<void> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `New NexByte Studio Enquiry: ${payload.projectType} — ${payload.name.trim()}`,
      from_name: payload.name.trim(),
      email: payload.email.trim(),
      business_name: payload.businessName.trim() || 'Not specified',
      project_type: payload.projectType,
      budget_range: payload.budgetRange,
      message: payload.description.trim(),
    }),
  });

  const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || data?.success === false) {
    throw new Error(`Web3Forms error (${response.status})`);
  }
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmissionResult> {
  if (!backendConfig.isConfigured) {
    return {
      ok: false,
      storedInDatabase: false,
      emailSent: false,
      errorMessage: 'Backend is not configured yet.',
    };
  }

  const tasks: { kind: 'db' | 'email'; promise: Promise<void> }[] = [];

  if (backendConfig.hasSupabase) {
    tasks.push({ kind: 'db', promise: submitToSupabase(payload) });
  }
  if (backendConfig.hasFormspree) {
    tasks.push({ kind: 'email', promise: submitToFormspree(payload) });
  } else if (backendConfig.hasWeb3Forms) {
    tasks.push({ kind: 'email', promise: submitToWeb3Forms(payload) });
  }

  const results = await Promise.allSettled(tasks.map((t) => t.promise));
  let storedInDatabase = false;
  let emailSent = false;
  const failures: string[] = [];

  results.forEach((result, index) => {
    const task = tasks[index];
    if (result.status === 'fulfilled') {
      if (task.kind === 'db') storedInDatabase = true;
      if (task.kind === 'email') emailSent = true;
    } else {
      failures.push(
        result.reason instanceof Error ? result.reason.message : 'Submission failed'
      );
    }
  });

  if (storedInDatabase || emailSent) {
    return {
      ok: true,
      storedInDatabase,
      emailSent,
    };
  }

  return {
    ok: false,
    storedInDatabase: false,
    emailSent: false,
    errorMessage:
      failures[0] ||
      'Unable to send your enquiry right now. Please use email or WhatsApp below.',
  };
}
