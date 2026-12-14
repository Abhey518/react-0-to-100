function Badge({ color="gold", children }) {
    return (
        <span style={{ background: color, padding: "2px 8px" }}>
            {children}
        </span>
    );
}

export default Badge;