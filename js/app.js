import { translations } from './data/translations.js';
import { questions } from './data/questions.js';
import { analyzeHealth } from './utils/assessmentEngine.js';
import { generateMealPlan } from './utils/mealPlanner.js';
import { checkViruddha } from './utils/viruddhaChecker.js';

const state = {
    lang: localStorage.getItem('satmya_lang') || 'en',
    user: null,
    profile: JSON.parse(localStorage.getItem('satmya_profile')) || {},
    healthReport: JSON.parse(localStorage.getItem('satmya_report')) || null,
    dietPlan: null,
    quizAnswers: {}
};

function t(key) {
    const dict = translations[state.lang] || translations['en'];
    return dict[key] || translations['en'][key] || key;
}

const app = {
    init: () => {
        // Event Listeners
        document.getElementById('lang-switch').value = state.lang;
        document.getElementById('lang-switch').addEventListener('change', (e) => {
            app.setLanguage(e.target.value);
        });

        // Initialize UI
        app.updateUI(); // Text and structure
        app.updateNavVisibility(); // Auth state

        // Restore session if exists
        const savedUser = localStorage.getItem('satmya_user');
        if (savedUser) {
            state.user = JSON.parse(savedUser);
            app.updateNavVisibility();
            // If report exists, generate diet plan silently
            if (state.healthReport) {
                state.dietPlan = generateMealPlan(state.healthReport);
            }
        }

        // Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('navbar');
            if (window.scrollY > 10) nav.classList.add('shrunk');
            else nav.classList.remove('shrunk');
        });

        // Nav click handlers
        document.querySelectorAll('.nav-item, .drawer-item').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const target = el.getAttribute('data-target');
                const scrollId = el.getAttribute('data-scroll');
                app.navigate(target, scrollId);
                app.closeMenu();
            });
        });

        // Close profile on outside click
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.profile-menu-container')) {
                document.getElementById('profile-dropdown').classList.remove('show');
            }
        });
    },

    setLanguage: (lang) => {
        state.lang = lang;
        localStorage.setItem('satmya_lang', lang);
        app.updateUI();
        // Re-render components
        const activeSec = document.querySelector('section.active')?.id;
        if (activeSec === 'assessment' && Object.keys(state.quizAnswers).length > 0) {
            app.renderQuestion(Object.keys(state.quizAnswers).length);
        }
        if (activeSec === 'report') app.renderReport();
        if (activeSec === 'diet-plan') app.generatePlan();
    },

    updateUI: () => {
        // Map all IDs to keys
        const map = {
            'app-name': 'app_name',
            'nav-home': 'nav_home', 'mob-home': 'nav_home',
            'nav-assess': 'nav_assess', 'mob-assess': 'nav_assess',
            'nav-report': 'nav_report', 'mob-report': 'nav_report',
            'nav-diet': 'nav_diet', 'mob-diet': 'nav_diet',
            'nav-avoid': 'nav_avoid', 'mob-avoid': 'nav_avoid',
            'nav-compat': 'nav_compat', 'mob-compat': 'nav_compat',
            'nav-logout': 'nav_logout', 'mob-logout': 'nav_logout',
            'prof-edit': 'prof_edit', 'mob-profile': 'nav_profile',

            'brand-title': 'app_name',
            'login-sub': 'login_title',
            'lbl-email': 'email_label', 'lbl-pass': 'pass_label',
            'btn-login': 'login_btn', 'txt-google': 'google_btn',
            'land-title': 'welcome_title', 'land-sub': 'welcome_subtitle',
            'btn-start': 'start_btn', 'btn-demo': 'demo_btn',
            'ft-report': 'feat_report', 'ft-diet': 'feat_diet', 'ft-avoid': 'feat_avoid',
            'prof-title': 'profile_title', 'prof-sub': 'profile_subtitle',
            'lbl-name': 'name', 'lbl-age': 'age', 'lbl-height': 'height', 'lbl-weight': 'weight',
            'btn-next': 'next',
            'rep-title': 'report_title',
            'tips-title': 'tips_title', 'btn-gen-plan': 'gen_plan_btn',
            'plan-title': 'plan_title', 'groc-title': 'grocery', 'avoid-title': 'avoid_title',
            'check-title': 'checker_title', 'btn-check': 'check_btn',
            'check-input': 'placeholder_check', 'btn-start-over': 'start_over', 'btn-back-Plan': 'back_plan'
        };

        for (const [id, key] of Object.entries(map)) {
            const el = document.getElementById(id);
            if (el) {
                if (el.tagName === 'INPUT' && key === 'placeholder_check') el.placeholder = t(key);
                else el.innerText = t(key);
            }
        }

        // Dynamic Labels Report
        if (document.getElementById('lbl-digest')) document.getElementById('lbl-digest').innerText = t('digest_score');
        if (document.getElementById('lbl-hydrate')) document.getElementById('lbl-hydrate').innerText = t('hydrate_score');
        if (document.getElementById('lbl-energy')) document.getElementById('lbl-energy').innerText = t('energy_score');
        if (document.getElementById('lbl-sleep')) document.getElementById('lbl-sleep').innerText = t('sleep_score');
    },

    updateNavVisibility: () => {
        const loggedIn = !!state.user;
        const hasReport = !!state.healthReport;

        // Desktop nav handling
        document.getElementById('nav-login-btn').style.display = loggedIn ? 'none' : 'block';
        document.getElementById('profile-trigger').style.display = loggedIn ? 'block' : 'none';

        // Hide standard navs if not logged in
        document.querySelectorAll('.desktop-nav .nav-item').forEach(el => {
            if (el.id === 'nav-home') return;
            el.style.display = loggedIn ? 'flex' : 'none';
            // Disable logic
            if (loggedIn && !hasReport && ['nav-diet', 'nav-avoid'].includes(el.id)) {
                el.classList.add('disabled');
            } else {
                el.classList.remove('disabled');
            }
        });

        // Mobile drawer handling
        document.getElementById('mobile-profile-sec').style.display = loggedIn ? 'flex' : 'none';
        document.getElementById('mob-logout').style.display = loggedIn ? 'block' : 'none';
        // Hide other links
        ['mob-assess', 'mob-report', 'mob-diet', 'mob-avoid', 'mob-compat', 'mob-profile'].forEach(id => {
            document.getElementById(id).style.display = loggedIn ? 'block' : 'none';
        });

        if (loggedIn) {
            document.getElementById('user-name-disp').innerText = state.user.name;
            document.getElementById('mob-user-name').innerText = state.user.name;
        }
    },

    navigate: (id, scrollId) => {
        // Access Control
        if (id !== 'login' && !state.user) {
            if (id === 'home' || id === 'landing') id = 'landing';
            else id = 'login';
        }

        // Feature Gating (Assessment Check)
        const gated = ['diet-plan', 'report', 'avoid-list'];
        if (state.user && !state.healthReport && gated.includes(id)) {
            app.showToast(t('warn_assess'));
            if (id !== 'report') return; // Allow report page if empty just to show "Empty" but better redirection
            id = 'assessment'; // Redirect to assessment if trying to access gated
        }

        // Activate Section
        document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(id);
        if (target) target.classList.add('active');

        // Scroll Logic
        if (scrollId) {
            setTimeout(() => {
                const el = document.getElementById(scrollId);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            window.scrollTo(0, 0);
        }

        // Active State Nav
        document.querySelectorAll('.nav-item').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-item[data-target="${id}"]`);
        if (activeLink && !scrollId) activeLink.classList.add('active'); // Don't highlight sub-sections as main active if scrolling
    },

    toggleMenu: () => {
        document.getElementById('mobile-drawer').classList.add('open');
        document.getElementById('drawer-overlay').classList.add('open');
    },

    closeMenu: () => {
        document.getElementById('mobile-drawer').classList.remove('open');
        document.getElementById('drawer-overlay').classList.remove('open');
    },

    toggleProfile: () => {
        document.getElementById('profile-dropdown').classList.toggle('show');
    },

    showToast: (msg) => {
        const t = document.getElementById('toast');
        t.innerText = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 3000);
    },

    login: () => {
        state.user = { name: "Demo User", email: "demo@satmya.app" };
        localStorage.setItem('satmya_user', JSON.stringify(state.user));
        app.updateNavVisibility();
        app.navigate('landing');
    },

    logout: () => {
        state.user = null;
        state.healthReport = null;
        localStorage.removeItem('satmya_user');
        localStorage.removeItem('satmya_report');
        localStorage.removeItem('satmya_profile');
        app.updateNavVisibility();
        app.navigate('login');
        app.closeMenu();
    },

    // --- Domain Logic ---
    startAssessment: () => { app.navigate('profile'); },

    submitProfile: () => {
        state.profile.name = document.getElementById('inp-name').value;
        state.profile.age = document.getElementById('inp-age').value;
        state.profile.height = document.getElementById('inp-height').value;
        state.profile.weight = document.getElementById('inp-weight').value;
        localStorage.setItem('satmya_profile', JSON.stringify(state.profile));

        state.quizAnswers = {};
        app.navigate('assessment');
        app.renderQuestion(0);
    },

    renderQuestion: (index) => {
        if (index >= questions.length) {
            app.finishAssessment();
            return;
        }
        const q = questions[index];
        document.getElementById('quiz-progress').innerText = t('q_progress').replace('{n}', index + 1);
        document.getElementById('q-text').innerText = q.text[state.lang] || q.text['en'];

        const container = document.getElementById('options-list');
        container.innerHTML = '';

        q.options.forEach(opt => {
            const label = opt.label[state.lang] || opt.label['en'];
            const div = document.createElement('div');
            div.className = 'option-card';
            div.innerHTML = `<span class="option-icon">${opt.icon}</span> <span>${label}</span>`;
            div.onclick = () => {
                state.quizAnswers[q.id] = opt.value;
                app.renderQuestion(index + 1);
            };
            container.appendChild(div);
        });
    },

    finishAssessment: () => {
        const result = analyzeHealth(state.quizAnswers);
        state.healthReport = result;
        localStorage.setItem('satmya_report', JSON.stringify(result));
        app.updateNavVisibility(); // Enable links
        app.renderReport();
        app.navigate('report');
        app.showToast("Assessment Completed!");
    },

    renderReport: () => {
        const r = state.healthReport;
        if (!r) return;

        document.getElementById('val-digest').innerText = r.digestion;
        document.getElementById('val-hydrate').innerText = r.hydration;
        document.getElementById('val-energy').innerText = r.energy;
        document.getElementById('val-sleep').innerText = r.sleep;

        if (state.profile.height && state.profile.weight) {
            const h = state.profile.height / 100;
            const bmi = (state.profile.weight / (h * h)).toFixed(1);
            let status = "Healthy";
            if (bmi < 18.5) status = "Underweight";
            if (bmi > 25) status = "Overweight";
            document.getElementById('bmi-text').innerText = t('bmi_msg').replace('{bmi}', bmi).replace('{status}', status);
        }

        const plan = generateMealPlan(r);
        state.dietPlan = plan;

        // Render Tips (Mock logic)
        document.getElementById('tips-container').innerHTML = plan.tips.map(tip => `<div class="tip-box">${tip}</div>`).join('');
    },

    generatePlan: () => {
        app.navigate('diet-plan');
        const p = state.dietPlan;
        if (!p) return;

        const renderMealCard = (key, titleKey) => {
            const item = p.meals[key];
            const ingRows = item.ingredients.map(ing => `
                <tr>
                    <td class="ing-name">${ing.name} <span style="font-size:0.8rem;color:#777">(${ing.reason})</span></td>
                    <td class="ing-qty">${ing.qty}</td>
                </tr>
            `).join('');

            const benefitsTags = item.benefits.map(b => `<span class="benefit-tag">✓ ${b}</span>`).join('');

            // Swap Options
            // We pass key and current name to swap handler
            const swapBtn = `<button class="swap-btn" onclick="app.doSwap('${key}')">🔄 Swap Option</button>`;

            return `
            <div class="meal-card" id="card-${key}">
                <div class="meal-header">
                   <h3 style="font-size:1.1rem; color:var(--primary-dark)">${t(titleKey)}</h3>
                   <span class="meal-time-badge">${item.type.toUpperCase()}</span>
                </div>
                
                <div class="meal-main-info">
                    <div>
                        <div class="meal-title">${item.name}</div>
                        <div class="meal-qty">Qty: ${item.qty}</div>
                    </div>
                    ${swapBtn}
                </div>

                <div class="ingredients-box">
                    <div style="font-size:0.85rem; font-weight:600; margin-bottom:8px; color:#555">INGREDIENTS TO ADD</div>
                    <table class="ing-table">
                        ${ingRows}
                    </table>
                </div>

                <div class="benefits-box">
                     ${benefitsTags}
                </div>

                <div class="why-user-box">
                    <strong>Why it suits you:</strong> Fits your goal and helps with ${state.healthReport.issues.length ? state.healthReport.issues[0] : 'general health'}.
                </div>
            </div>`;
        };

        const html =
            renderMealCard('breakfast', 'bf') +
            renderMealCard('lunch', 'ln') +
            renderMealCard('snack', 'sn') +
            renderMealCard('dinner', 'dn');

        document.getElementById('meals-container').innerHTML = html;

        // Avoid List
        const avoidHtml = p.avoid.map(a => `
            <div class="avoid-item">
                <span style="font-weight:500">🚫 ${a.food}</span>
                <span class="avoid-reason">${a.reason}</span>
            </div>
        `).join('');
        document.getElementById('avoid-list').innerHTML = avoidHtml;

        // Grocery List (Aggregated)
        let grocerySet = new Set();
        ['breakfast', 'lunch', 'snack', 'dinner'].forEach(m => {
            const meal = p.meals[m];
            meal.ingredients.forEach(i => grocerySet.add(i.name));
        });
        document.getElementById('grocery-list').innerHTML = Array.from(grocerySet).map(f => `<li>${f}</li>`).join('');
    },

    doSwap: (mealType) => {
        // Logic to swap a meal
        // We import swapMeal dynamically or assume it's available via module. 
        // Since we are in app.js module scope, we need to import it at top.
        // But app.js imports generateMealPlan. We need to update imports first?
        // Let's assume re-generating the whole plan for that slot for MVP simplicity or calling a helper.
        // Actually, let's just re-roll that specific slot in state and re-render.

        import('./utils/mealPlanner.js').then(module => {
            const current = state.dietPlan.meals[mealType];
            const newMeal = module.swapMeal(mealType, current.name, state.healthReport);
            state.dietPlan.meals[mealType] = newMeal;
            app.generatePlan(); // Re-render
            app.showToast(`Swapped to ${newMeal.name}`);
        });
    },

    demoPlan: () => {
        state.profile = { name: "Demo", age: 30, height: 170, weight: 70 };
        state.quizAnswers = { acidity: 'medium', sleep: 'disturbed', water: 'low' };
        const result = analyzeHealth(state.quizAnswers);
        state.healthReport = result;
        localStorage.setItem('satmya_report', JSON.stringify(result));
        app.updateNavVisibility();
        app.renderReport();
        app.navigate('report');
    },

    reset: () => {
        state.quizAnswers = {};
        state.healthReport = null;
        localStorage.removeItem('satmya_report');
        app.updateNavVisibility();
        app.navigate('landing');
    },

    showCheck: () => { app.navigate('checker'); },
    backToPlan: () => { app.navigate('diet-plan'); },
    checkCombo: () => {
        const val = document.getElementById('check-input').value;
        const res = checkViruddha(val);
        const box = document.getElementById('check-result');
        if (res && res.length > 0) {
            box.innerHTML = `<div class="tip-box" style="background:#FFEBEE; border-color:#F44336; color:#D32F2F">
                <strong>${t('unsafe')}</strong><br>${res[0].reason}
            </div>`;
        } else {
            box.innerHTML = `<div class="tip-box" style="background:#E8F5E9; border-color:#4CAF50; color:#2E7D32">
                <strong>${t('safe')}</strong><br>Enjoy your meal!
            </div>`;
        }
    }
};

window.app = app;
document.addEventListener('DOMContentLoaded', app.init);
