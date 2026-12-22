import './Tags.scss'

function Tags ({tags}) {
  return (
          <div className="tags">
            {tags.map((tag, id) => (
                 <ul className='tags-only' key={id}>
                    <li className='tags-li'>{tag}</li>
                </ul>
            ))}
          </div>
  );
};

export default Tags;