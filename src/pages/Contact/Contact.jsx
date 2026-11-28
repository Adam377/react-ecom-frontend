import { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
    const [isAvailableText, setIsAvailableText] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        setIsAvailableText(true);
    }

    return(
        <>
            <div className={styles.title}>Contact Us</div>
            <div className={styles.subtext}>Need support? Get in touch with us below and we'll respond as quickly as we can!</div>
            <div className={styles.subtext}>Make sure to visit out <a href='/faqs'>Frequently Asked Questions</a> page to make sure your query wasn't already answered there.</div>
            <div className={styles.contactFormContainer}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.formHeading}>Name<span className={styles.requiredField}>*</span></div>
                    <input name="name" />
                    <div className={styles.formHeading}>Email<span className={styles.requiredField}>*</span></div>
                    <input name="email" type="email" />
                    <div className={styles.formHeading}>Message<span className={styles.requiredField}>*</span></div>
                    <textarea className={styles.messageTextarea} name="message" />
                    <div className={styles.submitButton}>
                        <button type="submit">Search</button>
                    </div>
                </form>
            </div>
            {isAvailableText && <div>The form isn't available right now. Please try again later.</div>}
        </>
    );
}

export default Contact;