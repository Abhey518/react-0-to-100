function BookCard({title, author, price, inStock, deliveryFee=350, onSale, children}) {
    return (
        <div className="book-card">
            <h2>{title}</h2>
            <p>By {author.name} ({author.country}) </p>
            <p>Price: Rs. {price}</p>
            <p>With delivery: Rs. {price + deliveryFee}</p>
            <p>{inStock ? "In stock" : "Out of stock"}</p>
            {onSale ? <p> 🔥 On sale </p> : null}
            <div> {children} </div>
        </div>
    );
}

export default BookCard;