import { postJson } from '@/shared/lib/http';
import {
    type ContactFormValues,
    type ContactResponse,
    ContactResponseSchema,
} from './schemas';

export async function submitContactInquiry(command: ContactFormValues) {
    return postJson<ContactResponse>(
        '/api/contact',
        command,
        ContactResponseSchema
    );
}
