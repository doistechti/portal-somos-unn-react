export type SocialLinks = {
    linkedin?: string;
    instagram?: string;
    email?: string;
    website?: string;
};

export type Member = {
    id: string;
    name: string;
    role?: string;
    company?: string;
    imageUrl?: string;

    bio?: string;
    companyDescription?: string;
    location?: string;
    memberSince?: string;
    expertise?: string[];

    social?: SocialLinks;

    // admin
    orderIndex?: number;
    active?: boolean;
};

export type MemberAdminRequest = {
    name: string;
    role?: string;
    company?: string;
    imageUrl?: string;

    bio?: string;
    companyDescription?: string;
    location?: string;
    memberSince?: string;
    expertise?: string[];

    linkedinUrl?: string;
    instagramUrl?: string;
    email?: string;
    websiteUrl?: string;

    orderIndex: number;
    active: boolean;
};