import OpenAI from 'openai';

function getClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: 'https://api.deepseek.com/v1',
  });
}

export async function POST(request: Request) {
  try {
    const { inputs } = await request.json();

    const prompt = `You are a world-class forest ecologist and deforestation monitoring expert. Based on the following inputs, generate a comprehensive deforestation alert report and reforestation tracking plan.

INPUTS:
${inputs}

Please provide your response in this exact format:

## 🌲 Deforestation Alert & Reforestation Tracker

### Forest Area Overview
[Overview of the forest area and its ecological significance based on inputs]

### ⚠️ Deforestation Risk Assessment

#### Current Threat Level
[Low, Medium, High, or Critical with reasoning]

#### Primary Drivers of Deforestation
[Logging, agriculture, infrastructure, mining, etc.]

#### Recent Trends
[Historical deforestation rates and trends]

### 🛰️ Monitoring Recommendations

#### Satellite Imagery Strategy
[Recommended satellites and frequency for monitoring]

#### Ground Truthing Protocol
[Field verification methods and frequency]

#### Community-Based Monitoring
[How local communities can contribute to monitoring]

### 🌱 Reforestation Strategy

#### Native Species Selection
[Recommended tree species based on climate and ecosystem]

#### Planting Plan
[Area targets, planting seasons, and methods]

#### Success Metrics
[KPIs for tracking reforestation success]

### 📊 Carbon Sequestration Potential
[Estimated CO2 capture from reforestation efforts]

### 💰 Financial Plan

#### Reforestation Costs
[Cost per hectare, total budget requirements]

#### Funding Sources
[Grants, carbon credits, government programs, NGOs]

### 📅 5-Year Implementation Roadmap

#### Year 1
[Immediate actions and establishment phase]

#### Year 2-3
[Growth and monitoring phase]

#### Year 4-5
[Maintenance and impact assessment phase]

### 👥 Stakeholder Engagement Plan
[Government, local communities, NGOs, and private sector]

Be specific with hectares, tree counts, carbon estimates, and timelines.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'You are a world-class forest ecologist and deforestation monitoring expert.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const result = completion.choices[0]?.message?.content || 'No response generated.';
    return Response.json({ result });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return Response.json({ error: message }, { status: 500 });
  }
}
