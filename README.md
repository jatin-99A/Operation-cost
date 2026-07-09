# DataBase Design

Entity :-

Consulations

    -id(PK)
    -name
    -phone
    -email (optional)
    -treatment_id (optional) + (FK)
    -doctor_id (optional) + (FK)
    -message (optional)
    -status (pending, confirmed, completed, cancelled)
    -created_at
    -updated_at
    (index - status, created_at, doctor_id)

Treatments
    -id(pk)
    -name
    -slug
    -short_description
    -full_description
    -duration
    -success_rate
    -specializations_ID(FK)
    -recovery_time
    -hero_image
    -when_needed (array/list)
    -procedure_steps (array/list)
    -benefits (array/list)
    -faq (JSON/array)
    -is_active
    -created_at, updated_at

Doctors
    -id
    -name
    -slug
    -qualification
    -experience
    -profile_image
    -bio
    -hospital
    -languages
    -consultation_fee (optional)
    -available_days
    -available_time
    -phone (optional)
    -email (optional)
    -is_active
    -created_at
    -updated_at

specializations
    -id
    -name (e.g. Orthopedic Surgeon)
    -slug
    -description
    -is_active
    -created_at
    -updated_at

Doctor_specializations(Junction table)