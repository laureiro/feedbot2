export interface Business {
    id: string;
    name: string;
    slug: string;
    google_review_link: string | null;
    logo_url: string | null;
    notification_emails: string[];
    created_at: string;
    updated_at: string;
}

export interface QrScan {
    id: string;
    business_id: string;
    scanned_at: string;
    completed: boolean;
    source: string | null;
    metadata: Record<string, any> | null;
}

export interface Rating {
    id: string;
    business_id: string;
    qr_scan_id: string | null;
    stars: 1 | 2 | 3 | 4 | 5;
    phone: string | null;
    sent_to_google: boolean;
    created_at: string;
}

export interface Ticket {
    id: string;
    business_id: string;
    rating_id: string | null;
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    priority: 'low' | 'medium' | 'high';
    customer_phone: string | null;
    customer_email: string | null;
    message: string;
    internal_notes: string | null;
    created_at: string;
    updated_at: string;
    resolved_at: string | null;
}

export interface TicketAction {
    id: string;
    ticket_id: string;
    action_type: 'note' | 'status_change' | 'response' | 'escalation';
    description: string | null;
    created_by: string | null;
    created_at: string;
}
