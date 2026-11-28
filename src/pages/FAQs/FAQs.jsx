import styles from './FAQs.module.css';

const FAQs = () => {
    return(
        <>
            <div className={styles.faqsContainer}>
                <div className={styles.title}>Frequently Asked Questions</div>
                <div className={styles.questionContainer}>
                    <hr />
                    <div className={styles.faqContainer}>
                        <div className={styles.faqName}>How do I download products I've purchased?</div>
                        <div className={styles.faqAnswer}>Go to your <a href="/downloads">Downloads</a> page and you should be able to see the product you've purchased.</div>
                    </div>
                    <hr />
                    <div className={styles.faqContainer}>
                        <div className={styles.faqName}>How do I install products I've purchased?</div>
                        <div className={styles.faqAnswer}>
                            <div>{"1) Go to your file explorer and locate the downloaded zip file;"}</div>
                            <div>{"2) Extract the contents of the zip file"}</div>
                            <div>{"3) Copy and paste the contents into your RailWorks directory."}</div>
                        </div>
                    </div>
                    <hr />
                    <div className={styles.faqContainer}>
                        <div className={styles.faqName}>Can I use the TSR assets commercially?</div>
                        <div className={styles.faqAnswer}>Yes, provided they are a dependency and the assets themselves are not included as part of your project.</div>
                    </div>
                    <hr />
                    <div className={styles.faqContainer}>
                        <div className={styles.faqName}>What if I need extra support?</div>
                        <div className={styles.faqAnswer}>If you require additional support, please use our Contact Form and we will be in touch as soon as possible.</div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default FAQs;