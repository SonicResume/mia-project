<script lang="ts">
    import { user } from "$lib/stores";

    import { onMount } from 'svelte';
    import { WEBUI_API_BASE_URL } from '$lib/constants';

    let busy = false;
    let error = '';
    let membership: any = null;

    const planKeys: Record<string, string> = {
        'One-Time': 'day',
        'Monthly': 'monthly',
        'Annual': 'annual'
    };

    async function refreshMembership() {
        if (!localStorage.token) return;

        try {
            const res = await fetch(
                `${WEBUI_API_BASE_URL}/billing/status`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`
                    }
                }
            );

            if (!res.ok) throw Error('Billing status unavailable');

            membership = await res.json();
        } catch {
            membership = null;
        }
    }

    onMount(refreshMembership);

    async function selectPlan(name: string) {
        if (!localStorage.token) {
            location.href = '/auth?redirect=%2Fpricing';
            return;
        }

        if (name === 'Free') {
            location.href = '/';
            return;
        }

        if (busy || membership?.active) return;

        busy = true;
        error = '';

        try {
            const res = await fetch(
                `${WEBUI_API_BASE_URL}/billing/checkout`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${localStorage.token}`
                    },
                    body: JSON.stringify({
                        plan: planKeys[name]
                    })
                }
            );

            const data = await res.json();

            if (!res.ok || !data.url) {
                throw Error(data.detail || 'Checkout unavailable');
            }

            location.assign(data.url);
        } catch (e) {
            error = e instanceof Error ? e.message : 'Checkout unavailable';
        } finally {
            busy = false;
        }
    }


    async function cancelSubscription() {
        if (!confirm(
            'Cancel automatic renewal? Your current paid access remains available until the end of the billing period.'
        )) return;

        busy = true;
        error = '';

        try {
            const res = await fetch(
                `${WEBUI_API_BASE_URL}/billing/cancel`,
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${localStorage.token}`
                    }
                }
            );

            const data = await res.json();

            if (!res.ok || !data.ok) {
                throw Error(data.detail || 'Unable to cancel subscription');
            }

            await refreshMembership();
        } catch (e) {
            error = e instanceof Error ? e.message : 'Cancellation failed';
        } finally {
            busy = false;
        }
    }

    const plans = [
        {
            name: 'Free',
            price: '0',
            period: 'Forever',
            features: [
                'Access to AI assistants',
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
    <title>AVA Workspace — AI Assistant Pricing</title>
    <meta name="description" content="Affordable AI legal information, legal research, document drafting, multilingual translation, document analysis and business automation." />
</svelte:head>

<div class="mia-top"><a class="brand" href="/welcome.html"><img src="/ava-icon.png" alt="AVA Workspace" width="36" height="36" />AVA Workspace</a><nav aria-label="Main"><a href="/welcome.html">Home</a><a href="/about.html">About</a><a href="/welcome.html#request">Services</a><a href="/pricing" aria-current="page">Pricing</a>{#if $user?.id}<a class="login" href="/">Back to Chat</a>{:else}<a class="login" href="/auth">Sign In</a>{/if}</nav></div>
<main class="pricing">

    <div class="content">
        <header>
            <h1>Pricing</h1>
            <p>AI Legal Assistance, Document Drafting, Translation &amp; Business Automation</p>
        </header>


    {#if membership?.active}
        <p role="status">Your paid AVA membership is active.</p>
    {/if}
    {#if error}
        <p role="alert" style="color: #b91c1c">{error}</p>
    {/if}

    {#if membership?.cancelAtPeriodEnd}
        <p role="status">
            Automatic renewal is cancelled.
        </p>
    {:else if membership?.subscriptionStatus &&
        !['canceled', 'incomplete_expired'].includes(membership.subscriptionStatus)}
        <button
            type="button"
            class="subscribe"
            disabled={busy}
            on:click={cancelSubscription}
        >
            Cancel Subscription
        </button>
    {/if}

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


<button
    class="subscribe"
    disabled={busy || (plan.name !== 'Free' && membership?.active)}
    on:click={() => selectPlan(plan.name)}
>
                        {plan.button}
                    </button>
                </article>
            {/each}
        </section>

        <p class="currency">All prices in CAD.</p>

        <footer>
            <p class="disclaimer">
                AVA Workspace is an AI-powered legal information,
                research and document preparation platform, not a
                substitute for a licensed lawyer or paralegal.
                Using this platform does not establish a lawyer-client
                or paralegal-client relationship. AI-generated information
                and documents may contain errors or outdated information
                and should be independently verified before use.
            </p>

            <p class="copyright">
                © 2026 AVA Workspace. All rights reserved.
            </p>
        <div class="mia-policy-links" role="navigation" aria-label="Policies and contact"><a href="/about.html">About</a><a href="/terms.html">Terms of Use</a><a href="/privacy.html">Privacy Policy</a><a href="/disclaimer.html">Disclaimer</a><a href="/refunds.html">Refund Policy</a><a href="/welcome.html#request">Contact</a></div><div class="ava-parent">A SonicResume Group product</div></footer>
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

.mia-top{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;width:min(1000px,92%);margin:0 auto;padding:24px 0;background:white;color:#122038;font:15px/1.55 Inter,"Segoe UI",Arial,sans-serif}
.mia-top a{color:inherit;text-decoration:none;white-space:nowrap}
.mia-top .brand{display:flex;align-items:center;gap:10px;font-size:22px;letter-spacing:-1px;font-weight:720}
.mia-top nav{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px}
.mia-top a:hover,.mia-top a[aria-current]{color:#9c3805}
.mia-top .login{display:inline-block;background:#152341;color:white;border-radius:10px;padding:10px 20px;font-size:16px;font-weight:600}
.mia-top .login:hover{color:white;background:#9c3805}
@media(max-width:680px){.mia-top nav{width:100%;gap:10px;font-size:14px}.mia-top .login{padding:8px 12px;font-size:14px}}

.mia-policy-links{display:flex;flex-wrap:wrap;gap:6px 22px;justify-content:center;align-items:center;width:100%;flex:1 0 100%;padding:18px 0;margin:12px auto 0;border-top:1px solid #ecded6;font:500 15px/1.6 "Segoe UI",Arial,sans-serif}
.mia-policy-links a{display:inline-block;padding:6px 0;color:#9c3805;text-decoration:none;white-space:nowrap}
.mia-policy-links a:hover,.mia-policy-links a:focus-visible,.mia-policy-links a[aria-current]{text-decoration:underline;text-underline-offset:4px}
.ava-parent{width:100%;text-align:center;color:#526079;font:14px/1.5 "Segoe UI",Arial,sans-serif;padding:8px 0}@media(max-width:760px){.mia-top nav{width:100%;gap:10px;flex-wrap:wrap}}</style>
