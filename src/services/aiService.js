import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: 'demo-key', // In production, use environment variable
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateContent({ type, prompt, tone, targetAudience, platforms }) {
  try {
    // Since we can't make real API calls in this demo, return mock content
    // In production, this would make an actual API call
    
    const mockContent = {
      caption: `🚀 ${prompt}

${tone === 'Professional' ? 'Our latest insights reveal' : 'Check this out!'} that ${targetAudience || 'your audience'} loves authentic content that resonates with their goals.

${platforms.includes('instagram') ? '#ContentCreation #SocialMediaMarketing #CreatorLife' : ''}
${platforms.includes('linkedin') ? '#ProfessionalGrowth #ContentStrategy #DigitalMarketing' : ''}

What's your experience with this? Share in the comments! 👇`,

      post: `# ${prompt}

When it comes to creating content that truly resonates, understanding your ${targetAudience || 'audience'} is everything.

## Key Insights:
- Authentic storytelling drives 3x more engagement
- ${tone} content performs best for your demographic  
- Cross-platform consistency builds stronger brand recognition

## Action Steps:
1. Define your unique voice and stick to it
2. Create content pillars that align with your goals
3. Engage authentically with your community
4. Track performance and iterate based on data

${tone === 'Inspirational' ? 'Remember, every expert was once a beginner. Your journey and insights matter more than you think.' : 'These strategies have been proven across multiple campaigns and client accounts.'}

What questions do you have about content creation? Let's discuss in the comments!`,

      script: `[HOOK - First 3 seconds]
"${prompt}" - and I'm about to show you exactly why this matters.

[INTRODUCTION - 10 seconds]
Hi ${targetAudience || 'everyone'}! If you've been struggling with content creation, you're not alone. Today I'm sharing the exact strategy that changed everything.

[MAIN CONTENT - 30-45 seconds]
Here's what most people get wrong... [explain the problem]
But here's the game-changer... [present solution]
And the results speak for themselves... [show proof/results]

[CALL TO ACTION - 5 seconds]
${tone === 'Casual' ? 'Smash that follow button if this helped!' : 'Follow for more content strategy insights.'}
What's your biggest content challenge? Comment below!

[END SCREEN]
Thanks for watching - see you in the next one!`,

      visual: `Visual Concept: "${prompt}"

🎨 Primary Visual Elements:
- Color scheme: Modern gradient (purple to blue) reflecting the ${tone.toLowerCase()} tone
- Typography: Clean, readable sans-serif font
- Layout: Minimal, focused composition

📸 Composition Ideas:
1. Hero shot with overlaid text quote
2. Split-screen before/after concept  
3. Infographic-style data visualization
4. Behind-the-scenes candid moment

🎯 Platform Optimizations:
${platforms.includes('instagram') ? '- Instagram: Square format (1080x1080), bright colors, readable text' : ''}
${platforms.includes('tiktok') ? '- TikTok: Vertical format (9:16), bold text, trending visual elements' : ''}
${platforms.includes('linkedin') ? '- LinkedIn: Professional styling, data-focused visuals, muted color palette' : ''}

💡 Text Overlay: 
"${prompt}" - positioned for maximum readability
Target audience: ${targetAudience || 'General audience'}

📱 Mobile-first design ensuring clarity on small screens`
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    return mockContent[type] || 'Content generated successfully!'
  } catch (error) {
    console.error('Error generating content:', error)
    throw new Error('Failed to generate content')
  }
}