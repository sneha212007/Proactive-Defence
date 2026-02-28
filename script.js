const stepsData = [
    {
        id: '01',
        icon: 'fa-microchip',
        title: 'Continuous Telemetry',
        desc: 'Hardware-level sensors stream real-time process, memory, and I/O telemetry to the AMD Vault inference engine — 24/7, zero overhead.'
    },
    {
        id: '02',
        icon: 'fa-brain',
        title: 'AI Anomaly Detection',
        desc: 'A transformer-based model trained on millions of ransomware signatures and behaviors flags zero-day threats in under 12ms.'
    },
    {
        id: '03',
        icon: 'fa-lock',
        title: 'The Vault Defense Protocol',
        desc: 'Instant file shredding into AES-256 encrypted 500KB chunks. Data becomes a mosaic only AMD Vault can reassemble.'
    },
    {
        id: '04',
        icon: 'fa-arrows-rotate',
        title: 'Auto-Recovery',
        desc: 'Once the threat is neutralized, AMD Vault seamlessly reassembles your files — bit-perfect, zero data loss, no user intervention.'
    }
];

function init() {
    const container = document.getElementById('steps-container');
    
    // Inject Steps
    stepsData.forEach(step => {
        container.innerHTML += `
            <div class="step-card p-10 bg-black border border-white/5 relative group">
                <i class="fas ${step.icon} text-2xl mb-8 text-gray-500 group-hover:text-cyan-400 transition"></i>
                <h4 class="text-2xl font-bold mb-4">${step.title}</h4>
                <p class="text-gray-500 text-sm leading-relaxed mb-8">${step.desc}</p>
                <div class="text-[10px] font-bold text-gray-700 tracking-[0.3em] uppercase">Step ${step.id}</div>
            </div>
        `;
    });

    // Create Anomaly Bars
    const widgets = document.querySelectorAll('.anomaly-widget');
    widgets.forEach(w => {
        w.innerHTML = `<div class="text-[7px] uppercase tracking-tighter mb-2 text-cyan-400">Anomaly Detection</div>`;
        for(let i=0; i<10; i++) {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.animationDelay = `${i * 0.1}s`;
            w.appendChild(bar);
        }
    });

    observeSteps();
    animateStats();
    typeWriter(document.getElementById('main-heading'));
}

document.addEventListener('DOMContentLoaded', init);

// helpers

function observeSteps() {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.step-card').forEach(card => {
        observer.observe(card);
    });
}

function animateStats() {
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        let current = 0;
        const increment = Math.ceil(target / 50);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = current;
            }
        }, 30);
    });
}

function typeWriter(el, speed = 75) {
    if (!el) return;
    const text = el.textContent.trim();
    el.textContent = '';
    let idx = 0;
    const ticker = setInterval(() => {
        el.textContent += text.charAt(idx);
        idx += 1;
        if (idx >= text.length) {
            clearInterval(ticker);
        }
    }, speed);
}