import PropTypes from 'prop-types';
function List(props) {
  //now, list is reusable component
  const category = props.category;
  const itemList = props.items;

  //replace fruits with itemList, fruit with item
  const listItems = itemList.map((item) => (
    <li key={item.id}>
      {item.name}: &nbsp;
      <b>{item.calories}</b>
    </li>
  ));
  //&nbsp for space

  //convert list array into list item. cann use built-in map method
  //to display
  return (
    <>
      <h3 className="list-category">{category}</h3>
      <ol className="list-items">{listItems}</ol>
    </>
  );
}
List.propTypes ={
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({id:PropTypes.number,
                                            name: PropTypes.string,
                                            calories:PropTypes.number
    }))

}
List.defaultProps = {
    category: "Category",
    items: [],
}
export default List;
