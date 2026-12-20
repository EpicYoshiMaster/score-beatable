import { useMemo } from "react";
import type { HighScoreResult } from "~/types";
import { getCompletionRating, getTotalSongRating } from "~/utils/ratings";
import { Rating } from "./common";

interface TotalRatingProps {
	results: HighScoreResult[];
}

const TotalRating: React.FC<TotalRatingProps> = ({ results }) => {
	const completionRating = useMemo(() => {
		return getCompletionRating(results);
	}, [results]);

	const songRating = useMemo(() => {
		return getTotalSongRating(results);
	}, [results]);

	const playerRating = useMemo(() => {
		return completionRating + songRating;
	}, [completionRating, songRating]);

	return (
		<div className="common__rating total-rating">
			<div className="total-rating__rating-item">
				<div className="total-rating__rating-name">Total Completion</div>
				<Rating value={completionRating} />
			</div>
			<div className="total-rating__row">
				<span className="common__rating total-rating__operator">+</span>
				<div className="total-rating__rating-item">
					<div className="total-rating__rating-name">Song Rating</div>
					<Rating value={songRating} />
				</div>
			</div> 
			<div className="total-rating__row total-rating__row--last">
				<span className="common__rating total-rating__operator">=</span>
				<div className="total-rating__rating-item">
					<div className="total-rating__rating-name">Final Rating</div>
					<Rating value={playerRating} />
				</div>
			</div>
		</div>
	);
}

export default TotalRating;