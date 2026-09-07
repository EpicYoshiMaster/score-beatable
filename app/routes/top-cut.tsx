import { getTopCut } from "~/utils/ratings";
import { useMemo, useState } from "react";
import { useLayoutContext } from "~/hooks/useLayoutContext";
import TopCutResult from "~/components/TopCutResult";
import TotalRating from "~/components/TotalRating";

const TopCut: React.FC = () => {
	const { scores, ratingDisplay } = useLayoutContext();

	const [includeDlc, setIncludeDlc] = useState(true);

	const topCut = useMemo(() => {
		return getTopCut(scores, includeDlc, true);
	}, [includeDlc, scores]);

	return (
		<div className="top-cut">
			<div>
				<label htmlFor="includeDlc">Include DLC in Ratings</label>
				<input type="checkbox" checked={includeDlc} onChange={() => setIncludeDlc(!includeDlc)} />
			</div>
			<TotalRating results={scores} />
			<div className="top-cut__grid">
				{topCut.map((score, index) => {
					return (
						<TopCutResult key={index} result={score} ratingDisplay={ratingDisplay} />
					)
				})}
			</div>
		</div>
	);
}

export default TopCut;