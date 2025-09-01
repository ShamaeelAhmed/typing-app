import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase.config"

function TypingTest({ pressedLetters, setPressedLetters, highlightedLetter, setHighlightedLetters, setTime }) {
    const startRef = useRef(null);


    const navigate = useNavigate()
    const containerRef = useRef(null)
    const [text, setText] = useState("");

    const [visibleLetters, setVisibleLetters] = useState([])
    const [leftLetters, setLeftLetters] = useState("")
    const [loading, setLoading] = useState(true)
    const [wrongIndex, setWrongIndex] = useState(0)
    const [lineShift, setLineShift] = useState();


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
        if (visibleLetters.length > 0) {

            if (visibleLetters[visibleLetters.length - 1].style.color === "white" || visibleLetters[visibleLetters.length - 1].style.color === "red") {
                setLineShift((prev) => prev + 1)
                trackVisibleLetters()
            }
        }
    }, [pressedLetters])

    useEffect(() => {
        if (pressedLetters.length === 1) {
            startRef.current = performance.now();
        }
        if (pressedLetters.length > 0) {
            if (pressedLetters.length === text.length) {
                const end = performance.now()
                setTime(((end - startRef.current) / 1000).toFixed(2))
                navigate("/results")
                return
            }
            pressedLetters.split("").forEach((letter, index) => {
                if (letter != text[index]) {
                    setHighlightedLetters(prev => [...new Set([...prev, index])])
                }
            })
        }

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
        setLineShift(0)
    };

    useEffect(() => {
        console.error("visible letters are ", visibleLetters)
    }, [visibleLetters])

    const trackVisibleLetters = () => {
        console.log("Entered")
        if (!containerRef.current) return
        setVisibleLetters([])
        console.log("Entered 2")
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        console.log("Entered 3")
                        setVisibleLetters((prev) => [...prev, entry.target])
                    }
                });
            },
            {
                root: null,
                threshold: 0.1,
            }
        );
        const children = containerRef.current.querySelectorAll(".letter")
        children.forEach((child) => observer.observe(child))

        return () => observer.disconnect();
    }

    useEffect(() => {
        trackVisibleLetters()
    }, [lineShift])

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

    return (
        <section className="typingSection" tabIndex="0" onKeyDown={handleKeyDown}>
            <div >
                {loading ? <h2>Loading...</h2> : <div ref={containerRef} className="typingField" style={{ transform: `translateY(-${lineShift * 80}px)`, }}>{text.split("").map((letter, index) => {
                    return <span key={index} className="letter" style={{ color: highlightedLetter.includes(index) && "red" || (index < pressedLetters.length) && "white", borderLeft: index === pressedLetters.length && "2px solid white" }}>{letter}</span>
                })}
                </div>}

            </div>
        </section>
    )
}

export default TypingTest
