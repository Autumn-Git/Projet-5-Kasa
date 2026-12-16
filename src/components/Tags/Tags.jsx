import './Tags.scss'

const Tags = ({tags}) => {
  return (
          <div className="tags">
            {tags.map((tag, index) => (
                 <p className='tags-only'
                 key={index}>
                    {tag}
                </p>
            ))}
            <strong>
            </strong>
          </div>
  );
};

export default Tags;