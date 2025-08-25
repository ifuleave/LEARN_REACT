import CourseItem from "./CourseItem";
import { Fragment } from "react";
import Card from "../Card";

function CourseListCard({ title, items }) {

	const lastItemIndex = items.length - 1;

  return (
		// style = {{backgroundColor: 'black', color: 'white'	}}

		<>
		<Card title={title}>
			<div className="courses">
				{items.map((item/*,index*/) => (
					<Fragment key={item.id}>
					<CourseItem {...item} />
					{
						// 조건부 렌더링
						item.id !== items[lastItemIndex].id ? <hr className="divider"/> : null
						// index != lastItemIndex && <hr className="divider"/>
					}
					</Fragment>
				))}
			</div>
		</Card>
		</>
  );
}

export default CourseListCard;