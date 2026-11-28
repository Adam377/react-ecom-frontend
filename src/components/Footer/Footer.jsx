import { NavLink } from 'react-router-dom';

import styles from './Footer.module.css';

const Footer = () => {
    return (
        <>
            <div className={styles.footerContainer}>
                <div className={styles.footerContent}>
                    <section className={styles.footerColumn}>
                        <h3>INFORMATION</h3>
                        <NavLink to="/faqs">FAQs</NavLink>
                        <p>Newsletter</p>
                        <a className={styles.footerLink} href="https://docs.google.com/spreadsheets/d/1YCOIfQddapl5Q41QgT8fEHQazdM0aucUzPnhNIryBqc/edit?gid=0#gid=0" target="_blank" >Update Log</a>
                        <p>Privacy Policy</p>
                        <p>T&Cs</p>
                    </section>
                    <section className={styles.footerColumn}>
                        <h3>CUSTOMER SERVICE</h3>
                        <NavLink to="/contact">Contact Us</NavLink>
                    </section>
                    <section className={styles.footerColumn}>
                        <h3>PRODUCTS</h3>
                        <NavLink to="/products">View products</NavLink>
                    </section>
                </div>
            </div>
        </>
    );   
}

export default Footer;