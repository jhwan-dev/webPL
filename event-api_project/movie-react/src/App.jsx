import { useState, useEffect } from 'react'
import './App.css'

function App() {
    const [movies, setMovies] = useState([])
    const [movieTitle, setMovieTitle] = useState('')
    const [runtime, setRuntime] = useState('')
    const [editingId, setEditingId] = useState(null)

    // 목록 조회
    useEffect(() => {
        fetch('/movies')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('영화 목록 조회 실패')
                }
                return response.json()
            })
            .then((data) => {
                setMovies(data)
            })
            .catch((error) => {
                console.error(error)
            })
    }, [])

    // 등록
    async function addMovie(e) {
        e.preventDefault()
        const title = movieTitle.trim()
        const numberRuntime = Number(runtime)
        if (title === '' ||
            runtime.trim() === '' ||
            !Number.isSafeInteger(numberRuntime) ||
            numberRuntime <= 0) {
            alert('올바른 영화 제목과 상영시간을 입력하세요.')
            return
        }
        try {
            const response = await fetch('/movies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: title, runtime: numberRuntime })
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message || '영화 등록 실패')
            }
            setMovies(prevMovies => [...prevMovies, data])
            setMovieTitle('')
            setRuntime('')
        } catch (error) {
            console.error(error)
            alert(error.message)
        }
    }

    // 삭제
    async function deleteMovie(id) {
        if (!window.confirm('이 영화를 삭제하시겠습니까?')) {
            return
        }
        try {
            const response = await fetch(`/movies/${id}`, {
                method: 'DELETE'
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message || '영화 삭제 실패')
            }
            setMovies(prevMovies =>
                prevMovies.filter(movie => movie.id !== id)
            )
        } catch (error) {
            console.error(error)
            alert(error.message)
        }
    }

    // 수정
    async function updateMovie(e) {
        e.preventDefault()
        const title = movieTitle.trim()
        const numberRuntime = Number(runtime)
        if (title === '' ||
            runtime.trim() === '' ||
            !Number.isSafeInteger(numberRuntime) ||
            numberRuntime <= 0) {
            alert('올바른 영화 제목과 상영시간을 입력하세요.')
            return
        }
        try {
            const response = await fetch(`/movies/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: title, runtime: numberRuntime })
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message || '영화 수정 실패')
            }
            setMovies(prevMovies =>
                prevMovies.map(movie =>
                    movie.id === editingId ? data : movie
                )
            )
            setEditingId(null)
            setMovieTitle('')
            setRuntime('')
        } catch (error) {
            console.error(error)
            alert(error.message)
        }
    }

    // 수정 버튼을 눌렀을 때 실행
    function startEdit(movie) {
        setEditingId(movie.id)
        setMovieTitle(movie.title)
        setRuntime(String(movie.runtime))
    }

    // 화면에 표시할 JSX 반환
    return (
        <div className="app">
            <header className="app-header">
                <h1>영화 관리 시스템</h1>
                <p>React + Express REST API 실습</p>
                <div className="event-banner-placeholder">
                    <img
                        className="event-banner"
                        src="/images/movie-banner.jpg"
                        alt="영화 안내 배너" />
                </div>
            </header>

            <section className="panel">
                <div className="list-heading">
                    <h2 className="panel-title">영화 목록</h2>
                    <span className="count">총 {movies.length}편</span>
                </div>
                <ul className="event-list">
                    {movies.map((movie) => (
                        <li key={movie.id} className="event-item">
                            <div className="event-info">
                                <p className="event-title">{movie.title}</p>
                                <span className="event-meta">
                                    번호 {movie.id} · 상영시간 {movie.runtime}분
                                </span>
                            </div>
                            <div className="event-actions">
                                <button type="button" className="btn btn-secondary btn-small"
                                        onClick={() => startEdit(movie)}>
                                    수정
                                </button>
                                <button type="button" className="btn btn-secondary btn-small"
                                        onClick={() => {
                                            setEditingId(null)
                                            setMovieTitle('')
                                            setRuntime('')
                                        }}>
                                    취소
                                </button>
                                <button type="button" className="btn btn-danger btn-small"
                                        onClick={() => deleteMovie(movie.id)}>
                                    삭제
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="panel">
                <h2 className="panel-title">영화 등록</h2>
                <form className="event-form" onSubmit={editingId === null ? addMovie : updateMovie}>
                    <div className="field">
                        <label htmlFor="movie-title">영화 제목</label>
                        <input
                            id="movie-title"
                            type="text"
                            placeholder="영화 제목 입력"
                            value={movieTitle}
                            onChange={(e) => setMovieTitle(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="movie-runtime">상영시간(분)</label>
                        <input
                            id="movie-runtime"
                            type="number"
                            min="1"
                            placeholder="상영시간 입력"
                            value={runtime}
                            onChange={(e) => setRuntime(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        {editingId === null ? '등록' : '수정 완료'}
                    </button>
                </form>
            </section>
        </div>
    )
}

export default App