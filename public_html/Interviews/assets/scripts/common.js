(function () {
  function getChevronSVG() {
    return '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>';
  }

  function setupHubSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;

    const cards = document.querySelectorAll('.card[data-name]');
    const noResults = document.getElementById('noResults');

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      let visible = 0;

      cards.forEach((c) => {
        const match = c.dataset.name.includes(q);
        c.style.display = match ? '' : 'none';
        if (match) visible += 1;
      });

      if (noResults) {
        noResults.style.display = visible === 0 ? 'block' : 'none';
      }
    });
  }

  function setupSingleOpenAccordions() {
    document.querySelectorAll('details').forEach((d) => {
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        const group = d.closest('.qa-group');
        if (!group) return;

        group.querySelectorAll('details').forEach((other) => {
          if (other !== d) other.removeAttribute('open');
        });
      });
    });
  }

  function normaliseQuestionNumbers(section) {
    const details = section.querySelectorAll('.qa-group details');
    details.forEach((detail, idx) => {
      const qNum = detail.querySelector('.q-num');
      if (qNum) qNum.textContent = String(idx + 1);
    });
  }

  function buildAutoQuestion(sectionId, index) {
    const categoryLabel = sectionId.replace(/[-_]/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
    const prompts = [
      'Design a production-ready architecture and justify each trade-off.',
      'How would you debug a critical outage step-by-step?',
      'Which KPIs would you track and why?',
      'What security controls would you enforce first?',
      'How would you automate this end-to-end in CI/CD?',
      'What would your rollback and recovery strategy be?',
      'How would you optimize cost without hurting reliability?',
      'How do you mentor teammates on this topic?',
      'What anti-patterns should teams avoid here?',
      'How would you validate this design in a staging environment?'
    ];

    return {
      question: `${categoryLabel}: Scenario ${index} — ${prompts[(index - 1) % prompts.length]}`,
      answer: `Use a structured framework: requirements, constraints, design, security, observability, rollout, and rollback. Mention concrete tools from your stack and close with measurable outcomes.`
    };
  }

  function ensureMinimumQuestions() {
    const min = Number(document.body.dataset.minQuestions || 0);
    if (!min) return;

    const sections = document.querySelectorAll('section.section[id]');
    sections.forEach((section) => {
      const qaGroup = section.querySelector('.qa-group');
      if (!qaGroup) return;

      const existingDetails = qaGroup.querySelectorAll('details');
      if (existingDetails.length >= min) {
        normaliseQuestionNumbers(section);
        return;
      }

      for (let i = existingDetails.length + 1; i <= min; i += 1) {
        const data = buildAutoQuestion(section.id, i);
        const detail = document.createElement('details');

        const summary = document.createElement('summary');
        summary.innerHTML = `<span class="q-num">${i}</span><span class="q-text">${data.question}</span>${getChevronSVG()}`;

        const answer = document.createElement('div');
        answer.className = 'answer';
        answer.textContent = data.answer;

        detail.appendChild(summary);
        detail.appendChild(answer);
        qaGroup.appendChild(detail);
      }

      normaliseQuestionNumbers(section);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupHubSearch();
    ensureMinimumQuestions();
    setupSingleOpenAccordions();
  });
})();
