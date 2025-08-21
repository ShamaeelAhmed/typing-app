import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase.config"

function TypingTest() {
    const [text, setText] = useState("");
    const [pressedLetters, setPressedLetters] = useState("")
    const [leftLetters, setLeftLetters] = useState("")
    const [loading, setLoading] = useState(true)
    const [wrongIndex, setWrongIndex] = useState(0)
    const [highlightedLetter, setHighlightedLetters] = useState([])

    useEffect(() => {
        const fetchText = async () => {
            try {
                const docRef = doc(db, "privateData", "myWords");
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    randomizeData(docSnap.data().text)

                } else {
                    console.log("No such document!")
                }
            }
            catch (error) {
                console.error("Error fetching data", error);
            }
        };

        fetchText()

    }, [])

    useEffect(() => {
        pressedLetters.split("").forEach((letter, index) => {
            if (letter != text[index]) {
                setHighlightedLetters(prev => [...new Set([...prev, index])])
            }
        })
    }, [pressedLetters])

    const randomizeData = (data) => {
        let results = ""

        data.forEach(() => {
            const randIndex = Math.floor(Math.random() * data.length)
            const randomWord = data[randIndex];
            if (['.', ',', ';'].includes(randomWord)) {
                results += randomWord

            }
            else {
                results += (results ? " " : "") + randomWord

            }
        })

        setText(results)
        setLeftLetters(results)
        setLoading(false)
    };

    useEffect(() => {
        console.log(`The highlighted indexes are ${highlightedLetter}`)
    }, [highlightedLetter])

    const handleKeyDown = (event) => {
        if (event.key === 'Shift' || event.key === 'CapsLock' || event.key === 'Enter' || event.key === 'Control') return

        console.log("key pressed: ", event.key)
        console.log(`The pressed Letters are ${pressedLetters}`)


        if (event.key === 'Backspace') {
            if (text.length !== leftLetters.length) {
                setWrongIndex((prev) => prev = prev -= 1)
                setHighlightedLetters((prev) => prev.slice(0, -1))
                setPressedLetters((prev) => prev.slice(0, -1))
            }
            return
        }
        setPressedLetters((prev) => prev += event.key)

        if (event.key == leftLetters[wrongIndex]) {
            setLeftLetters((prev) => prev.slice(1))
        } else {
            setWrongIndex((prev) => prev += 1)
        }

    }

    return (// Work on the apppearence of text.
        <section className="typingSection">
            <div>
                {loading ? <h2>Loading...</h2> : <div tabIndex="0" onKeyDown={handleKeyDown} className="typingField" style={{}}>{text.split("").map((letter, index) => {
                    return <letter key={index} style={{ color: highlightedLetter.includes(index) && "red" || (index < pressedLetters.length) && "white", borderLeft: index === pressedLetters.length && "2px solid white" }}>{letter}</letter>
                })}
                </div>}

            </div>
        </section>
    )
}

export default TypingTest
