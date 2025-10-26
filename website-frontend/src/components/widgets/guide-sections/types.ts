export interface GuideSection {
    id: string;
    title: string;
    description: string;
    subsections: {
        title: string;
        description: string;
        image: string;
        alt: string;
        links?: {
            text: string;
            url: string;
        }[];
    }[];
}

export interface Props {
    sections: GuideSection[];
}