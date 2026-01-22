import { MovieReview } from "../interfaces";

export const Movies = ({ values }: { values: MovieReview[] }) => {
  return (
    <div>
      {values.map((value) => {
        return (
          <div className="container" key={value.id}>
            <h1 className="justify-content : color: bg-black">{value.name}</h1>
            <p> Genre :{value.genres}</p>
            <p
              dangerouslySetInnerHTML={{ __html: value.summary }}
              className=" font-serif: color bg-black"
            ></p>
            <img className="image" src={value.image.medium} />
          </div>
        );
      })}
    </div>
  );
};
