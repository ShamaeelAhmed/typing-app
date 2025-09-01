
function Results({ pressedLetters, highlightedLetter, time }) {

    return (
        <div class="resultsSectionContainer">
            <section class="typingResults">
                <div>
                    <p>Gross Speed</p>
                    <h2>{(pressedLetters.length / 5 / (time / 60)).toFixed(0)} WPM</h2>
                </div>
                <div>
                    <p>Net Speed</p>
                    <h2>{(pressedLetters.length / 5 / (time / 60)).toFixed(0) - (highlightedLetter.length / (time / 60)).toFixed(0)} WPM</h2>
                </div>
                <div>
                    <p>Speed in CPM</p>
                    <h2>{(pressedLetters.length / (time / 60)).toFixed(0)} CPM</h2>
                </div>
                <div>
                    <p>Accuracy</p>
                    <h2>{(((pressedLetters.length - highlightedLetter.length) / pressedLetters.length) * 100).toFixed(0)}%</h2>
                </div>
            </section>
        </div>
    )
}

export default Results
