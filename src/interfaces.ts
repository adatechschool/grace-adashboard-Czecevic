enum Genre {
  Drama = "Drama",
  Comedy = "Comedy",
  Action = "Action",
}

export interface films {
  id: number;
  name: string;
  genres: Genre;
  summary: string;
  image: {
    medium: string;
  };
}
export type MovieReview = Pick<
  films,
  "id" | "name" | "summary" | "genres" | "image"
>;
