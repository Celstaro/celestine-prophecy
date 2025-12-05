// Questions Data for Astrology Birth Time Correction
const QUESTIONS_DATA = {
    "title": "پرسش‌نامه اصلاح ساعت تولد - چارت آسترولوژی",
    "description": "پرسش‌نامه جامع برای اصلاح دقیق ساعت تولد بر اساس ویژگی‌های شخصیتی و زندگی",
    "categories": [
        {
            "id": "personal_info",
            "title": "اطلاعات شخصی",
            "icon": "user",
            "questions": [
                {
                    "id": "name",
                    "type": "text",
                    "question": "نام و نام خانوادگی شما چیست؟",
                    "required": true
                },
                {
                    "id": "birth_date",
                    "type": "text",
                    "question": "تاریخ تولد شما (روز/ماه/سال) چیست؟",
                    "required": true
                },
                {
                    "id": "birth_time",
                    "type": "multiple_choice",
                    "question": "ساعت تولد شما تقریبی است یا دقیق؟",
                    "options": [
                        "کاملاً دقیق (ساعت و دقیقه)",
                        "تقریبی (فقط ساعت)",
                        "صبح یا عصر (نامشخص)",
                        "کاملاً نامشخص"
                    ],
                    "requires_time_input": true,
                    "time_input_label": "لطفاً ساعت تقریبی خود را وارد کنید (مثل 14:30)",
                    "required": true
                },
                {
                    "id": "birth_place",
                    "type": "text",
                    "question": "محل تولد شما (شهر و کشور) کجاست؟",
                    "required": true
                },
                {
                    "id": "family_order",
                    "type": "multiple_choice",
                    "question": "فرزند چندم خانواده هستید؟",
                    "options": [
                        "فرزند اول",
                        "فرزند دوم",
                        "فرزند سوم",
                        "فرزند چهارم یا بیشتر"
                    ],
                    "has_additional_info": true,
                    "additional_info_label": "توضیحات اضافی در مورد خانواده (اختیاری)",
                    "required": true
                },
                {
                    "id": "siblings_count",
                    "type": "multiple_choice",
                    "question": "چند خواهر و برادر دارید؟",
                    "options": [
                        "تنها فرزند",
                        "۱ خواهر/برادر",
                        "۲ خواهر/برادر",
                        "۳ خواهر/برادر",
                        "۴ یا بیشتر"
                    ],
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد خواهر و برادرها (اختیاری)",
                    "required": true
                },
            ]
        },
        {
            "id": "family_relationships",
            "title": "روابط خانوادگی",
            "icon": "users",
            "questions": [
                {
                    "id": "parents_relationship",
                    "type": "multiple_choice",
                    "question": "رابطه والدین شما با یکدیگر چگونه بود؟",
                    "options": [
                        "عالی و پایدار",
                        "متوسط با نوسانات",
                        "پرتنش و مشکل‌دار",
                        "طلاق یا جدائی",
                        "فوت یکی از والدین"
                    ],
                    "requires_dates": ["mother_death_date", "father_death_date"],
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد والدین و خانواده (اختیاری)",
                    "required": true
                },
                {
                    "id": "relationship_with_father",
                    "type": "multiple_choice",
                    "question": "ارتباط شما با پدر چگونه است؟",
                    "options": [
                        "خیلی نزدیک و صمیمی",
                        "خوب و دوستانه",
                        "متوسط",
                        "متنفر و دور",
                        "فوت شده"
                    ],
                    "has_birth_date": true,
                    "birth_date_label": "تاریخ تولد پدر (اختیاری برای اصلاح دقیق)",
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد پدر (اختیاری)",
                    "required": true
                },
                {
                    "id": "relationship_with_mother",
                    "type": "multiple_choice",
                    "question": "ارتباط شما با مادر چگونه است؟",
                    "options": [
                        "خیلی نزدیک و صمیمی",
                        "خوب و دوستانه",
                        "متوسط",
                        "متنفر و دور",
                        "فوت شده"
                    ],
                    "has_birth_date": true,
                    "birth_date_label": "تاریخ تولد مادر (اختیاری برای اصلاح دقیق)",
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد مادر (اختیاری)",
                    "required": true
                }
            ]
        },
        {
            "id": "appearance",
            "title": "ویژگی‌های ظاهری",
            "icon": "eye",
            "questions": [
                {
                    "id": "eye_color",
                    "type": "multiple_choice",
                    "question": "رنگ چشم شما چیست؟",
                    "options": [
                        "آبی",
                        "سبز",
                        "قهوه‌ای",
                        "سیاه",
                        "هیزل (ترکیبی - قهوه‌ای با حلقه سبز)",
                        "عسلی/طلایی",
                        "ترکیبی"
                    ],
                    "required": true
                },
                {
                    "id": "height",
                    "type": "multiple_choice",
                    "question": "قد شما تقریباً چقدر است؟",
                    "options": [
                        "کوتاه (زیر ۱۶۰ سانتی‌متر)",
                        "متوسط (۱۶۰-۱۷۵ سانتی‌متر)",
                        "بلند (۱۷۵-۱۸۵ سانتی‌متر)",
                        "خیلی بلند (بالای ۱۸۵ سانتی‌متر)"
                    ],
                    "required": true
                },
                {
                    "id": "distinctive_marks",
                    "type": "textarea",
                    "question": "آیا علائم خاصی در بدن دارید؟ (خال، جای زخم، علائم مادرزادی)",
                    "has_additional_info": true,
                    "additional_info_label": "توضیحات اضافی در مورد ویژگی‌های ظاهری (اختیاری)",
                    "required": false
                }
            ]
        },
        {
            "id": "marital_status",
            "title": "وضعیت تاهل و روابط",
            "icon": "heart",
            "questions": [
                {
                    "id": "marital_status",
                    "type": "multiple_choice",
                    "question": "وضعیت تاهل شما چگونه است؟",
                    "options": [
                        "مجرد",
                        "متأهل (اولین ازدواج)",
                        "مجدداً متأهل",
                        "طلاق گرفته",
                        "همسر فوت شده"
                    ],
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد وضعیت تاهل (اختیاری)",
                    "required": true
                },
                {
                    "id": "children_count",
                    "type": "multiple_choice",
                    "question": "آیا فرزند دارید؟",
                    "options": [
                        "ندارم",
                        "۱ فرزند",
                        "۲ فرزند",
                        "۳ فرزند",
                        "۴ فرزند یا بیشتر"
                    ],
                    "requires_birth_dates": "children",
                    "birth_dates_label": "تاریخ تولد فرزندان (اختیاری برای اصلاح دقیق)",
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد فرزندان (اختیاری)",
                    "required": true
                },
                {
                    "id": "relationship_commitment",
                    "type": "multiple_choice",
                    "question": "در روابط، آیا فرد متعهد و وفاداری هستید؟",
                    "options": [
                        "کاملاً متعهد و وفادار",
                        "بیشتر اوقات متعهد",
                        "گاهی مشکل دارم",
                        "اغلب مشکل دارم",
                        "تمایلی به تعهد ندارم"
                    ],
                    "has_additional_info": true,
                    "additional_info_label": "توضیحات اضافی در مورد شخصیت عاطفی و روابط (اختیاری)",
                    "required": true
                }
            ]
        },
        {
            "id": "life_events",
            "title": "رویدادهای مهم زندگی",
            "icon": "calendar",
            "questions": [
                {
                    "id": "major_life_events",
                    "type": "textarea",
                    "question": "رویدادهای مهم زندگی که تأثیر زیادی بر شما گذاشتند (مثل تغییر شغل، ازدواج، طلاق، مهاجرت، فوت عزیزان و...)",
                    "has_additional_info": true,
                    "additional_info_label": "جزئیات بیشتر از رویدادها و تأثیرات آن‌ها (اختیاری)",
                    "required": true
                },
                {
                    "id": "challenges",
                    "type": "textarea",
                    "question": "چه چالش‌ها یا تجربیات دشواری در زندگی داشته‌اید که تأثیر عمیقی بر شما گذاشتند؟",
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات تکمیلی در مورد چالش‌ها و روش مواجهه با آن‌ها (اختیاری)",
                    "required": true
                }
            ]
        },
        {
            "id": "personality",
            "title": "ویژگی‌های شخصیتی",
            "icon": "brain",
            "questions": [
                {
                    "id": "personality_type",
                    "type": "multiple_choice",
                    "question": "شخصیت غالب شما چگونه است؟",
                    "options": [
                        "برون‌گرا و اجتماعی",
                        "درون‌گرا و آرام",
                        "ترکیبی (درون‌گرا با تمایل اجتماعی)",
                        "مسئولیت‌پذیر و منظم",
                        "آزادیخواه و غیرقابل پیش‌بینی"
                    ],
                    "required": true
                },
                {
                    "id": "decision_making",
                    "type": "multiple_choice",
                    "question": "چگونه تصمیم‌های مهم می‌گیرید؟",
                    "options": [
                        "عجولانه و سریع",
                        "با فکر و مشورت",
                        "تحلیل عمیق و کند",
                        "بر اساس احساسات",
                        "بر اساس منطق و واقعیت"
                    ],
                    "required": true
                },
                {
                    "id": "challenge_approach",
                    "type": "multiple_choice",
                    "question": "در مواجهه با مشکلات چگونه عمل می‌کنید؟",
                    "options": [
                        "سریع و قاطع",
                        "با صبر و تامل",
                        "باجمع آوری مشورت",
                        "اجتناب و به تعویق انداختن",
                        "تکیه بر دیگران"
                    ],
                    "required": true
                },
                {
                    "id": "talents",
                    "type": "textarea",
                    "question": "چه استعدادها یا توانایی‌های خاصی دارید؟",
                    "required": false
                }
            ]
        },
        {
            "id": "spiritual",
            "title": "ابعاد معنوی و روحانی",
            "icon": "star",
            "questions": [
                {
                    "id": "spiritual_interests",
                    "type": "multiple_choice",
                    "question": "آیا به مسائل معنوی و روحانی علاقه دارید؟",
                    "options": [
                        "علاقه زیادی دارم",
                        "علاقه متوسطی دارم",
                        "کمی علاقه‌مندم",
                        "تمایلی ندارم",
                        "مخالف هستم"
                    ],
                    "required": true
                },
                {
                    "id": "metaphysical_experiences",
                    "type": "multiple_choice",
                    "question": "آیا تجربه‌های ماوراء الطبیعه داشته‌اید؟",
                    "options": [
                        "تجربه‌های مکرر",
                        "چند تجربه مشخص",
                        "یک یا دو تجربه",
                        "اطمینانی ندارم",
                        "اصلاً نداشته‌ام"
                    ],
                    "required": true
                },
                {
                    "id": "fears_beliefs",
                    "type": "textarea",
                    "question": "باورهای اصلی و ترس‌های مهم شما چیست؟",
                    "required": true
                }
            ]
        },
        {
            "id": "migration_travel",
            "title": "مهاجرت و مسافرت",
            "icon": "plane",
            "questions": [
                {
                    "id": "migration_experience",
                    "type": "multiple_choice",
                    "question": "آیا تجربه مهاجرت داشته‌اید؟",
                    "options": [
                        "بله، چندین بار",
                        "بله، یک بار",
                        "خیر، ولی قصد مهاجرت دارم",
                        "خیر، هرگز فکر نکرده‌ام"
                    ],
                    "requires_location_details": true,
                    "location_details_label": "لطفاً جزئیات مهاجرت را مشخص کنید: شهر و کشور مبدأ و مقصد، سال مهاجرت",
                    "has_additional_info": true,
                    "additional_info_label": "توضیحات اضافی در مورد تجربه مهاجرت (اختیاری)",
                    "required": true
                },
                {
                    "id": "travel_interest",
                    "type": "multiple_choice",
                    "question": "علاقه شما به مسافرت چقدر است؟",
                    "options": [
                        "خیلی زیاد - مسافرتم",
                        "متوسط - گاهی مسافرتم",
                        "کم - کمتر مسافرتم",
                        "اصلاً علاقه‌ای ندارم"
                    ],
                    "has_additional_info": true,
                    "additional_info_label": "اطلاعات اضافی در مورد سفرها و مقصدهای مورد علاقه (اختیاری)",
                    "required": true
                }
            ]
        },
        {
            "id": "health",
            "title": "سلامت جسمانی",
            "icon": "heart",
            "questions": [
                {
                    "id": "health_status",
                    "type": "multiple_choice",
                    "question": "وضعیت سلامتی شما چگونه است؟",
                    "options": [
                        "عالی و سالم",
                        "خوب، مشکلات کمی دارم",
                        "متوسط، مشکلات جزئی دارم",
                        "ضعیف، مشکلات جدی دارم"
                    ],
                    "required": true
                },
                {
                    "id": "family_medical_history",
                    "type": "textarea",
                    "question": "آیا سابقه پزشکی خاصی در خانواده دارید که می‌تواند به اصلاح ساعت تولد کمک کند؟",
                    "required": false
                }
            ]
        },
        {
            "id": "career_finance",
            "title": "وضعیت شغلی و مالی",
            "icon": "briefcase",
            "questions": [
                {
                    "id": "career_status",
                    "type": "multiple_choice",
                    "question": "وضعیت شغلی شما چگونه است؟",
                    "options": [
                        "کارمند تمام‌وقت",
                        "کارمند پاره‌وقت",
                        "کارآفرین و کسب‌وکار شخصی",
                        "آزادکار و فریلنسر",
                        "بیکار یا در حال تحصیل"
                    ],
                    "required": true
                },
                {
                    "id": "financial_ease",
                    "type": "multiple_choice",
                    "question": "کسب درآمد برای شما چقدر آسان است؟",
                    "options": [
                        "خیلی راحت",
                        "متوسط",
                        "کمی سخت",
                        "خیلی سخت",
                        "نامشخص"
                    ],
                    "required": true
                },
                {
                    "id": "business_investment",
                    "type": "textarea",
                    "question": "آیا تجربه‌ای در زمینه کسب‌وکار، خرید و فروش یا سرمایه‌گذاری داشته‌اید؟",
                    "required": false
                }
            ]
        }
    ],
    "file_upload_section": {
        "title": "آپلود فایل‌ها و مدارک",
        "description": "لطفاً تصاویر و مدارک مورد نیاز را آپلود کنید. برای بهترین کیفیت، از عکس‌های اصلی گوشی خود استفاده کنید - نیازی به کاهش حجم نیست",
        "max_file_size": 50, // MB
        "supported_formats": ["jpg", "jpeg", "png", "webp"],
        "required_files": [
            "عکس واضح از چهره و قد شما (ترجیحاً عکس کامل بدن)",
            "دستخط شما (در صورت امکان)"
        ],
        "optional_files": [
            "فایل صوتی کوتاه صحبت کردن",
            "عکس خانواده",
            "مدارک پزشکی مرتبط",
            "اسناد مهاجرت"
        ],
        "upload_tips": [
            "عکس خود را در مکانی با نور کافی بگیرید",
            "صورت و بدن شما باید کاملاً مشخص باشد",
            "دستخط باید واضح و خوانا باشد",
            "کیفیت بالای عکس‌ها به اصلاح دقیق‌تر کمک می‌کند"
        ]
    }
};

// Form State Management
let currentSection = 0;
let formData = {};
let uploadedFiles = {};

// Icon mapping for categories
const ICON_MAP = {
    'user': 'user',
    'users': 'users',
    'eye': 'eye',
    'heart': 'heart',
    'calendar': 'calendar',
    'brain': 'brain',
    'star': 'star',
    'plane': 'plane',
    'briefcase': 'briefcase'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS_DATA, ICON_MAP };
}