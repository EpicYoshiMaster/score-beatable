import { getMaxPossibleRating } from "~/utils/ratings";
import { Rating } from "./common";

const MAXIMUM_RATINGS = [
	{ name: 'No Double Time, No DLC', rating: getMaxPossibleRating(false, false) },
	{ name: 'No Double Time, With DLC', rating: getMaxPossibleRating(false, true) },
	{ name: 'Double Time, No DLC', rating: getMaxPossibleRating(true, false) },
	{ name: 'Double Time, WIth DLC', rating: getMaxPossibleRating(true, true) },
]

const MaxRatings = () => {
	return (
		<div className="max-ratings">
			<div className="max-ratings__title">Maximum Ratings</div>
			<div className="max-ratings__row">
				{MAXIMUM_RATINGS.map(({ name, rating }) => (
					<div className="max-ratings__item" key={name}>
						<div className="max-ratings__name">{name}</div>
						<Rating value={rating} />
					</div>
				))}
			</div>
		</div>
	);
}

export default MaxRatings;