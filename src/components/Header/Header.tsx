import './Header.css';
import icone_logo from '../../assets/Casa Di Saporii.png';
import { Nav, Navbar } from 'react-bootstrap';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';

export default function Header() {

    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const isLoggedIn = useMemo(() => {
        return !!Cookies.get('auth_hash');
    }, []);

    const handleLogout = () => {
        Cookies.remove('auth_hash');
        navigate('/');
        window.location.reload();
    };

    const handleSearch = () => {
        if (!searchTerm.trim()) return;
        navigate(`/produtos/pesquisa?query=${encodeURIComponent(searchTerm)}`);
        setSearchTerm('');
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    };

    return (
        <header>
            <Navbar expand="md" className="container_geral container_header">

                <img className="logo_mobile" src={icone_logo} />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">

                        {/* 1/3: Icone seta */}
                        <Nav.Item>
                            <Link to={"/"} title='Ir para a página inicial'>
                                <svg className="icone_seta" width="71" height="71" viewBox="0 0 71 71" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M7.31032 55.2665C7.3133 55.7456 7.70771 56.1351 8.18679 56.1321C8.66586 56.1291 9.05539 55.7347 9.0524 55.2556L8.8027 15.1877C8.79971 14.7086 8.4053 14.3191 7.92623 14.3221C7.44715 14.3251 7.05763 14.7195 7.06061 15.1986L7.31032 55.2665ZM21.3688 34.5344C21.0333 34.874 21.0368 35.4293 21.3764 35.7647L38.0294 52.2114C38.369 52.5468 38.9243 52.5434 39.2597 52.2037C39.5951 51.8641 39.5917 51.3088 39.2521 50.9734L24.1 35.9982L62.0665 35.7616C62.5456 35.7586 62.9351 35.3642 62.9322 34.8851C62.9292 34.406 62.5348 34.0165 62.0557 34.0195L24.0891 34.2561L39.0534 19.1041C39.3889 18.7645 39.3854 18.2092 39.0458 17.8738C38.7061 17.5384 38.1508 17.5418 37.8154 17.8814L21.3688 34.5344Z"
                                        fill="white" />
                                </svg>
                            </Link>
                        </Nav.Item>

                        {/* 2/3: Barra de pesquisa */}
                        <Nav.Item className="busca">
                            <svg viewBox="0 0 27 32" xmlns="http://www.w3.org/2000/svg">
                                <path d="" fill="#867B7B" />
                            </svg>

                            <input
                                className="input-pesquisa"
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="pesquisar"
                            />
                        </Nav.Item>

                        {
                            isLoggedIn ? (
                                <Nav.Item className="botoes_direita">

                                    {/* Cadastro */}
                                    <Link to={"/produtos/cadastro"} title='Cadastrar produto'>
                                        <svg className="add" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                                            <path fill="currentColor" d="M240 48c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 192-192 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l192 0 0 192c0 8.8 7.2 16 16 16s16-7.2 16-16l0-192 192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-192 0 0-192z" />
                                        </svg>
                                    </Link>

                                    {/* Logout */}
                                    <button onClick={handleLogout} title='Sair'>
                                        <svg className="logout" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                            <path fill="currentColor" d="M18.3 261.7c-3.1-3.1-3.1-8.2 0-11.3l144-144c2.3-2.3 5.7-3 8.7-1.7l0 0c3 1.2 4.9 4.2 4.9 7.4l0 88c0 4.4 3.6 8 8 8l120 0c17.7 0 32 14.3 32 32l0 32c0 17.7-14.3 32-32 32l-120 0c-4.4 0-8 3.6-8 8l0 88c0 3.2-1.9 6.2-4.9 7.4s-6.4 .6-8.7-1.7l-144-144zM151 95L7 239c-9.4 9.4-9.4 24.6 0 33.9l0 0 144 144c6.9 6.9 17.2 8.9 26.2 5.2S192 409.7 192 400l0-80 112 0c26.5 0 48-21.5 48-48l0-32c0-26.5-21.5-48-48-48l-112 0 0-80c0-9.7-5.8-18.5-14.8-22.2S157.9 88.2 151 95zM328 464c-4.4 0-8 3.6-8 8s3.6 8 8 8l88 0c53 0 96-43 96-96l0-256c0-53-43-96-96-96l-88 0c-4.4 0-8 3.6-8 8s3.6 8 8 8l88 0c44.2 0 80 35.8 80 80l0 256c0 44.2-35.8 80-80 80l-88 0z" />
                                        </svg>
                                    </button>

                                </Nav.Item>
                            ) : (
                                <Nav.Item>
                                    <Link to={"/login"} title='Fazer login'>
                                        <img className="logo" src={icone_logo} />
                                    </Link>
                                </Nav.Item>
                            )
                        }

                    </Nav>
                </Navbar.Collapse>

                <Navbar.Toggle aria-controls="basic-navbar-nav" className='ms-auto' />
            </Navbar>
        </header>
    )
}