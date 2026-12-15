export default function Other({ other, onOtherChange }) {
    return (
        <section className="form-other">
            <h2>Additional Information</h2>
            <div>
                <label htmlFor="other">
                    Other Details
                </label>
                <textarea
                    id="other"
                    name="other"
                    rows="4"
                    placeholder="e.g. volunteer work, awards, interests"
                    value={other}
                    onChange={onOtherChange}
                />
            </div>
        </section>
    );
}