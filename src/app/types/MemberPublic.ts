export interface MemberPublic {
    id: number;
    name: string;
    role?: string;
    company?: string;
    imageUrl?: string;
    location?: string;
    memberSince?: string;
    bio?: string;
    companyDescription?: string;
    expertise: string[];
    social?: {
        linkedin?: string;
        instagram?: string;
        email?: string;
        website?: string;
    };
}