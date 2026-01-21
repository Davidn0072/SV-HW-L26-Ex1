export const Genre = {
    nullGenere: "",
    Fiction: "Fiction",
    NonFiction: "Non-Fiction",
    Biography: "Biography",
    ScienceFiction: "Science Fiction",
    Fantasy: "Fantasy",
} as const;

export type Genre = typeof Genre[keyof typeof Genre]; // "Fiction" | "Non-Fiction" | ...


export type Book = {
    title: string;
    author: string;
    publishedDate: Date;
    available: boolean;
    genre: Genre;
};
