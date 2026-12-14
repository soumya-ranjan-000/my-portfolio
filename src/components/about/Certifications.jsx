const Certifications = ({ data }) => (
    <div>
        <h3 className="eyebrow mb-4">Certifications</h3>
        <ul className="border-t border-line">
            {data.map((cert) => (
                <li key={cert} className="flex items-baseline gap-3 border-b border-line py-4 text-paper">
                    <span className="font-mono text-[11px] text-primary-400">◆</span>
                    {cert}
                </li>
            ))}
        </ul>
    </div>
);

export default Certifications;
