import "./Mines.css";

export default function Mine() {
    let mines = Array(24).fill(null).map((_, i) =>(
            <div className="mines" key = {i}></div>
        )
    )
    return (
        <div className="container">
            <h1 className="gameTitle">Mines</h1>
            <div className="totalAmount">Total: 100000</div>
            <div className="gameContainer">
                <div className="betContainer">
                    <h3>Bet Amount</h3>
                    <input type="number" />
                    <h3>Mines</h3>
                    <input type="number" />
                </div>
                <div className="minesContainer">
                    {mines}
                </div>
            </div>
        </div>
    );
}
