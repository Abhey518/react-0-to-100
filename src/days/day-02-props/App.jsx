import BookCard from "./BookCard";
import Badge from "./Badge";

const atomicHabits = {
    title: "Atomic Habits",
    author: { name: "James Clear", country: "USA" },
    price: 2800,
    inStock: true,
    deliveryFee: 0,
    onSale: true,
};

export default function App() {
    return (
        <div>
            <BookCard
                title="Madol Doova"
                author={{ name: "Martin Wickramasinghe", country: "Sri Lanka" }}
                price={1500}
                inStock={false}
            >
                <Badge>Best seller</Badge>
            </BookCard>
                    

            <BookCard
                {...atomicHabits}
            >
                <Badge color="lightgreen">New</Badge>
            </BookCard>
        </div>
    );
}