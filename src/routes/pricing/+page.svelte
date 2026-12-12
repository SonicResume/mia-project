<script lang="ts">
    import { user } from "$lib/stores";
    const plans = [
        {
            name: 'Free',
            price: '0',
            period: 'Forever',
            features: [
                'Access to Ava',
                '10 AI messages total',
                'Basic legal information',
                'No credit card required'
            ],
            button: 'Start Free'
        },
        {
            name: 'One-Time',
            price: '4.99',
            period: '24-hour access',
            features: [
                'All public AI assistants',
                'Legal writing and research',
                'Translation and document analysis',
                'No recurring payments'
            ],
            button: 'Buy Now'
        },
        {
            name: 'Monthly',
            price: '19.99',
            period: 'Per month',
            features: [
                'All public AI assistants',
                'Legal writing and research',
                'Translation and document analysis',
                'Business and coding assistance'
            ],
            button: 'Subscribe'
        },
        {
            name: 'Annual',
            price: '199.99',
            period: 'Per year',
            features: [
                'All public AI assistants',
                'All monthly plan features',
                '12 months of access',
                'Save approximately 17%'
            ],
            button: 'Subscribe'
        }
    ];
</script>

<svelte:head>
    <title>Justice On Call — AI Assistant Pricing</title>
    <meta name="description" content="Affordable AI legal information, legal research, document drafting, multilingual translation, document analysis and business automation." />
</svelte:head>

<main class="pricing">
    <nav>
        <a href="/" class="brand">Justice On Call</a>
        {#if $user}
            <a href="/" class="login">Back to Chat</a>
        {:else}
            <a href="/auth" class="login">Sign in</a>
        {/if}
    </nav>

    <div class="content">
        <header>
            <h1>Pricing</h1>
            <p>AI Legal Assistance, Document Drafting, Translation &amp; Business Automation</p>
        </header>

        <section class="plans">
            {#each plans as plan}
                <article>
                    <h2>{plan.name}</h2>

                    <div class="price">${plan.price}</div>
                    <div class="period">{plan.period}</div>

                    <ul>
                        {#each plan.features as feature}
                            <li>
                                <span class="check">✓</span>
                                <span>{feature}</span>
                            </li>
                        {/each}
                    </ul>

                    <button class="subscribe" disabled>
                        {plan.button}
                    </button>
                </article>
            {/each}
        </section>

        <p class="currency">All prices in CAD.</p>

        <footer>
            <p class="disclaimer">
                Justice On Call is an AI-powered legal information,
                research and document preparation platform, not a
                substitute for a licensed lawyer or paralegal.
                Using this platform does not establish a lawyer-client
                or paralegal-client relationship. AI-generated information
                and documents may contain errors or outdated information
                and should be independently verified before use.
            </p>

            <p class="copyright">
                © 2026 Justice On Call. All rights reserved.
            </p>
        </footer>
    </div>
</main>

<style>
    .pricing {
        box-sizing: border-box;
        height: 100dvh;
        overflow-y: auto;
        background: #ffffff;
        color: #1f2937;
        padding: 20px 24px;
        font-family: inherit;
        display: flex;
        flex-direction: column;
    }

    nav {
        width: 100%;
        max-width: 1100px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .brand {
        color: #ea580c;
        font-size: 24px;
        font-weight: 800;
    }

    .login {
        border: 1px solid #ea580c;
        padding: 7px 16px;
        border-radius: 7px;
        font-size: 13px;
    }

    .content {
        width: 100%;
        max-width: 1100px;
        margin: auto;
        padding: 32px 0;
    }

    header {
        text-align: center;
        margin-bottom: 28px;
    }

    h1 {
        font-size: 30px;
        font-weight: 750;
        margin-bottom: 8px;
    }

    header p {
        color: #64748b;
        font-size: 14px;
        line-height: 1.6;
    }

    .plans {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 14px;
        align-items: stretch;
    }

    article {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        padding: 20px 16px;
        display: flex;
        flex-direction: column;
        box-shadow: 0 4px 16px rgba(0,0,0,0.05);
    }

    h2 {
        font-size: 19px;
        font-weight: 700;
        text-align: center;
    }

    .price {
        font-size: 30px;
        font-weight: 800;
        color: #ea580c;
        text-align: center;
        margin-top: 14px;
    }

    .period {
        color: #64748b;
        font-size: 12px;
        text-align: center;
    }

    ul {
        list-style: none;
        padding: 18px 0;
        flex: 1;
    }

    li {
        display: flex;
        gap: 7px;
        font-size: 13px;
        line-height: 1.5;
        padding: 7px 0;
    }

    .check {
        color: #ea580c;
        font-weight: 700;
        flex-shrink: 0;
    }

    .subscribe {
        width: 100%;
        background: #ea580c;
        color: #ffffff;
        padding: 10px;
        border-radius: 7px;
        font-size: 13px;
        font-weight: 700;
    }

    .subscribe:disabled {
        opacity: 0.65;
        cursor: not-allowed;
    }

    .currency {
        text-align: center;
        color: #64748b;
        font-size: 12px;
        margin-top: 18px;
    }

    footer {
        max-width: 1000px;
        margin: 24px auto 0;
        text-align: center;
    }

    .disclaimer {
        border-top: 1px solid #e5e7eb;
        padding-top: 16px;
        color: #64748b;
        font-size: 11px;
        line-height: 1.7;
        font-style: italic;
    }

    .copyright {
        color: #64748b;
        font-size: 12px;
        margin-top: 14px;
    }

    @media (max-width: 900px) {
        .plans {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 500px) {
        .plans {
            grid-template-columns: 1fr;
        }

        .pricing {
            padding: 16px;
        }

        .brand {
            font-size: 20px;
        }
    }
</style>
