function BiomarkerEditor({

    biomarkers,
    setBiomarkers,

}) {

    if (!biomarkers)
        return null;

    return (

        <div className="info-card">

            <h2>Review OCR</h2>

            {

                Object.entries(biomarkers).map(

                    ([key, value]) => (

                        <div
                            key={key}
                            className="bio-row"
                        >

                            <label>

                                {key}

                            </label>

                            <input
                                value={value}
                                onChange={(e) =>
                                    setBiomarkers({

                                        ...biomarkers,

                                        [key]:
                                            Number(
                                                e.target.value
                                            ),

                                    })
                                }
                            />

                        </div>

                    )

                )

            }

        </div>

    );

}

export default BiomarkerEditor;