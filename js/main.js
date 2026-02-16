$(document).ready(function() {
    'use strict';
    
    // Counter Animation
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = Math.floor(current);
            }, 16);
        });
    }

    // Trigger counter animation when hero section is visible
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(heroSection);
    }
    
    // Navigation scroll effect
    $(window).scroll(function() {
        const navbar = document.getElementById('mainNav');
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
            if (navbar) {
                navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                navbar.style.borderBottom = '1px solid rgba(0, 212, 255, 0.2)';
            }
        } else {
            $('.navbar').removeClass('scrolled');
            if (navbar) {
                navbar.style.background = 'rgba(26, 26, 26, 0.95)';
                navbar.style.borderBottom = 'none';
            }
        }
    });
    
    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 70
            }, 1000);
        }
    });
    
    // Active navigation link
    $(window).scroll(function() {
        var scrollDistance = $(window).scrollTop();
        
        $('section').each(function(i) {
            if ($(this).position().top <= scrollDistance + 100) {
                $('.nav-link.active').removeClass('active');
                $('.nav-link').eq(i).addClass('active');
            }
        });
    }).scroll();
    
    // Tech card hover effects
    $('.tech-card').hover(
        function() {
            $(this).find('.card-overlay').fadeIn(300);
        },
        function() {
            $(this).find('.card-overlay').fadeOut(300);
        }
    );
    
    // Explore button clicks
    $('.btn-explore').click(function() {
        var tech = $(this).data('tech');
        showTechDetails(tech);
    });
    
    // Timeline animation on scroll
    function animateTimeline() {
        $('.timeline-item').each(function() {
            var elementTop = $(this).offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();
            
            if (elementTop < windowBottom - 100) {
                $(this).addClass('animate');
            }
        });
    }
    
    $(window).scroll(animateTimeline);
    animateTimeline();
    
    // Chat interface functionality
    var chatInterface = $('#chatInterface');
    var chatToggle = $('#chatToggleBtn');
    var chatClose = $('#chatClose');
    var chatMessages = $('#chatMessages');
    var chatInput = $('#chatInput');
    var chatSend = $('#chatSend');
    var chatSuggestions = $('#chatSuggestions');
    var chatNotification = $('#chatNotification');
    
    // Toggle chat interface
    chatToggle.click(function() {
        chatInterface.toggleClass('active');
        if (chatInterface.hasClass('active')) {
            chatNotification.hide();
            chatInput.focus();
        }
    });
    
    // Close chat interface
    chatClose.click(function() {
        chatInterface.removeClass('active');
    });
    
    // Hero chat button
    $('#heroChat').click(function() {
        chatInterface.addClass('active');
        chatNotification.hide();
        chatInput.focus();
    });
    
    // Navigation chat button
    $('#chatToggle').click(function() {
        chatInterface.addClass('active');
        chatNotification.hide();
        chatInput.focus();
    });
    
    // Send chat message
    function sendMessage() {
        var message = chatInput.val().trim();
        if (message) {
            addUserMessage(message);
            chatInput.val('');
            
            // Simulate AI response
            setTimeout(function() {
                var response = generateAIResponse(message);
                addBotMessage(response);
            }, 1000);
        }
    }
    
    chatSend.click(sendMessage);
    
    chatInput.keypress(function(e) {
        if (e.which === 13) {
            sendMessage();
        }
    });
    
    // Suggestion chips
    $('.suggestion-chip').click(function() {
        var question = $(this).data('question');
        addUserMessage(question);
        
        setTimeout(function() {
            var response = generateAIResponse(question);
            addBotMessage(response);
        }, 1000);
    });
    
    // Add user message to chat
    function addUserMessage(message) {
        var messageHtml = `
            <div class="message user-message">
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="message-content">
                    <p>${message}</p>
                </div>
            </div>
        `;
        chatMessages.append(messageHtml);
        scrollToBottom();
    }
    
    // Add bot message to chat
    function addBotMessage(message) {
        var messageHtml = `
            <div class="message bot-message">
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${message}</p>
                </div>
            </div>
        `;
        chatMessages.append(messageHtml);
        scrollToBottom();
    }
    
    // Scroll chat to bottom
    function scrollToBottom() {
        chatMessages.scrollTop(chatMessages[0].scrollHeight);
    }
    
    // Generate AI responses
    function generateAIResponse(message) {
        var responses = {
            'ai': [
                "AI is revolutionizing industries with machine learning, natural language processing, and computer vision. Key trends include responsible AI development, AI-powered agents, and integration with quantum computing.",
                "The future of AI includes more autonomous systems, better human-AI collaboration, and breakthrough applications in healthcare, education, and scientific research.",
                "AI careers are booming! Consider roles like AI Engineer, Machine Learning Specialist, AI Ethicist, or Prompt Engineer. The field is expected to grow 40% annually."
            ],
            'robotics': [
                "Robotics is evolving beyond traditional automation. We're seeing humanoid robots, collaborative robots (cobots), and AI-enhanced systems that can learn and adapt.",
                "Healthcare robotics is transforming surgery, rehabilitation, and patient care. Robots are becoming more precise, safer, and capable of working alongside medical professionals.",
                "The robotics industry is deploying over 2 million robots globally, with applications in manufacturing, logistics, healthcare, and even domestic assistance."
            ],
            'vr': [
                "Virtual Reality is becoming more immersive with OLED microdisplays, haptic feedback, and standalone devices. The technology is expanding beyond gaming into education, training, and therapy.",
                "VR applications include virtual meetings, immersive learning experiences, architectural visualization, and therapeutic treatments for phobias and PTSD.",
                "The VR market has over 31 million active users and is growing rapidly as hardware becomes more affordable and content more diverse."
            ],
            'space': [
                "Space technology is experiencing a commercial boom with reusable rockets, small satellites, and private space missions. Companies like SpaceX are making space more accessible.",
                "Future space trends include Mars colonization, asteroid mining, space tourism, and advanced satellite networks for global internet coverage.",
                "Over 5,000 satellites are currently active in orbit, supporting communications, GPS, weather monitoring, and scientific research."
            ],
            'smart cities': [
                "Smart cities use IoT sensors, 5G networks, and AI to optimize traffic, energy consumption, and public services. Over 1,000 cities worldwide are implementing smart technologies.",
                "Key features include intelligent transportation systems, smart grids, environmental monitoring, and data-driven urban planning for sustainability.",
                "Smart city technologies improve quality of life through reduced traffic congestion, lower energy consumption, and better emergency response systems."
            ],
            'blockchain': [
                "Blockchain is evolving beyond cryptocurrency into supply chain management, digital identity, smart contracts, and decentralized finance (DeFi) with a $2 trillion market cap.",
                "Future blockchain applications include real-world asset tokenization, cross-chain interoperability, and sustainable blockchain solutions with lower energy consumption.",
                "Blockchain careers include Blockchain Developer, Smart Contract Engineer, DeFi Specialist, and Blockchain Security Analyst."
            ],
            'metaverse': [
                "The Metaverse combines VR, AR, blockchain, and AI to create persistent virtual worlds for work, social interaction, and entertainment with over 400 million users.",
                "Key technologies include photorealistic avatars, virtual real estate, digital fashion, and Web3 integration for true digital ownership.",
                "Metaverse applications span virtual offices, immersive education, digital art galleries, and new forms of social interaction and commerce."
            ],
            'career': [
                "Future tech careers include AI Ethicist (+85% growth), Robotics Engineer (+60% growth), VR/AR Developer (+70% growth), and Space Systems Engineer (+90% growth).",
                "Emerging roles also include Blockchain Developer, Smart City Planner, Metaverse Architect, and Quantum Computing Specialist.",
                "To prepare for these careers, focus on STEM education, coding skills, and staying updated with emerging technologies through continuous learning."
            ]
        };
        
        var lowerMessage = message.toLowerCase();
        
        // Determine response category
        var category = 'general';
        if (lowerMessage.includes('ai') || lowerMessage.includes('artificial intelligence')) category = 'ai';
        else if (lowerMessage.includes('robot')) category = 'robotics';
        else if (lowerMessage.includes('vr') || lowerMessage.includes('virtual reality')) category = 'vr';
        else if (lowerMessage.includes('space')) category = 'space';
        else if (lowerMessage.includes('smart city') || lowerMessage.includes('smart cities')) category = 'smart cities';
        else if (lowerMessage.includes('blockchain') || lowerMessage.includes('crypto')) category = 'blockchain';
        else if (lowerMessage.includes('metaverse')) category = 'metaverse';
        else if (lowerMessage.includes('career') || lowerMessage.includes('job')) category = 'career';
        
        if (responses[category]) {
            return responses[category][Math.floor(Math.random() * responses[category].length)];
        }
        
        // Default responses
        var defaultResponses = [
            "That's a fascinating question about future technology! I can help you explore AI, Robotics, VR, Space Tech, Smart Cities, Blockchain, and the Metaverse. What specific area interests you most?",
            "Future technology is evolving rapidly across multiple domains. Would you like to learn about specific innovations in AI, robotics, or perhaps career opportunities in emerging tech fields?",
            "I'm here to guide you through the exciting world of future technology. Feel free to ask about any of our featured categories or upcoming trends!",
            "Technology is reshaping our world in incredible ways. What aspect of future tech would you like to explore - from artificial intelligence to space exploration?"
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    // Show tech details modal/popup
    function showTechDetails(tech) {
        var techData = {
            'ai': {
                title: 'Artificial Intelligence',
                description: 'Explore the cutting-edge world of AI with machine learning, neural networks, and intelligent systems.',
                trends: ['Responsible AI Development', 'AI-Powered Agents', 'Quantum-AI Integration', 'Personalized AI Applications'],
                careers: ['AI Engineer', 'Machine Learning Specialist', 'AI Ethicist', 'Prompt Engineer']
            },
            'robotics': {
                title: 'Robotics',
                description: 'Discover advanced robotics from humanoid companions to industrial automation systems.',
                trends: ['Humanoid Robots', 'Collaborative Robotics', 'AI-Enhanced Systems', 'Medical Robotics'],
                careers: ['Robotics Engineer', 'Automation Specialist', 'Robot Programmer', 'Mechatronics Engineer']
            },
            'vr': {
                title: 'Virtual Reality',
                description: 'Immerse yourself in virtual worlds with cutting-edge VR technology and applications.',
                trends: ['OLED Microdisplays', 'Haptic Feedback', 'Standalone Devices', 'Mixed Reality'],
                careers: ['VR Developer', 'UX Designer', '3D Artist', 'VR Content Creator']
            },
            'space': {
                title: 'Space Technology',
                description: 'Journey through commercial space exploration and satellite innovations.',
                trends: ['Reusable Rockets', 'Small Satellites', 'Space Tourism', 'Mars Colonization'],
                careers: ['Aerospace Engineer', 'Satellite Systems Engineer', 'Mission Specialist', 'Space Data Analyst']
            },
            'smart-cities': {
                title: 'Smart Cities',
                description: 'Explore IoT-connected urban infrastructure and sustainable city planning.',
                trends: ['5G Connectivity', 'IoT Sensors', 'AI Urban Planning', 'Sustainable Transportation'],
                careers: ['Smart City Planner', 'IoT Engineer', 'Urban Data Analyst', 'Sustainability Consultant']
            },
            'blockchain': {
                title: 'Blockchain',
                description: 'Discover decentralized technologies and the future of digital transactions.',
                trends: ['DeFi Evolution', 'Cross-Chain Solutions', 'NFTs Beyond Art', 'Sustainable Blockchain'],
                careers: ['Blockchain Developer', 'Smart Contract Engineer', 'DeFi Specialist', 'Crypto Analyst']
            },
            'metaverse': {
                title: 'Metaverse',
                description: 'Enter virtual worlds where digital and physical realities converge.',
                trends: ['Photorealistic Avatars', 'Virtual Real Estate', 'Web3 Integration', 'Digital Fashion'],
                careers: ['Metaverse Developer', 'Virtual World Designer', '3D Environment Artist', 'Digital Asset Creator']
            }
        };
        
        var data = techData[tech];
        if (data) {
            // Add a chat message about the selected technology
            addBotMessage(`Great choice! ${data.description} Key trends include: ${data.trends.join(', ')}. Career opportunities: ${data.careers.join(', ')}. Would you like to know more about any specific aspect?`);
            
            // Show chat interface if not already visible
            if (!chatInterface.hasClass('active')) {
                chatInterface.addClass('active');
                chatNotification.hide();
            }
        }
    }
    
    // Particle animation for hero section
    function createParticles() {
        var particles = $('#particles');
        var particleCount = 50;
        
        for (var i = 0; i < particleCount; i++) {
            var particle = $('<div class="particle"></div>');
            particle.css({
                position: 'absolute',
                width: Math.random() * 4 + 1 + 'px',
                height: Math.random() * 4 + 1 + 'px',
                background: 'rgba(0, 212, 255, ' + (Math.random() * 0.5 + 0.2) + ')',
                borderRadius: '50%',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: 'particleFloat ' + (Math.random() * 10 + 5) + 's linear infinite'
            });
            particles.append(particle);
        }
    }
    
    // Add particle float animation
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            @keyframes particleFloat {
                0% {
                    transform: translateY(100vh) translateX(0px);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px);
                    opacity: 0;
                }
            }
        `)
        .appendTo('head');
    
    // Initialize particles
    createParticles();
    
    // Counter animation for stats
    function animateCounters() {
        $('.stat-number').each(function() {
            var $this = $(this);
            var countTo = $this.text();
            
            $({ countNum: 0 }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }
    
    // Trigger counter animation when about section is visible
    $(window).scroll(function() {
        var aboutSection = $('#about');
        var windowBottom = $(window).scrollTop() + $(window).height();
        
        if (aboutSection.offset().top < windowBottom - 100) {
            animateCounters();
            $(window).off('scroll', arguments.callee);
        }
    });
    
    // Loading animation
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });
    
    // Add some interactive effects
    $('.tech-card').on('mouseenter', function() {
        $(this).find('.card-icon').addClass('pulse');
    }).on('mouseleave', function() {
        $(this).find('.card-icon').removeClass('pulse');
    });
    
    // Add pulse animation class
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            .pulse {
                animation: pulse 1s infinite;
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
        `)
        .appendTo('head');
    
    // Initialize tooltips if Bootstrap is available
    if (typeof bootstrap !== 'undefined') {
        var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
    
    // Add some Easter eggs
    var konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    var konamiIndex = 0;
    
    $(document).keydown(function(e) {
        if (e.keyCode === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg activated!
                $('body').addClass('matrix-mode');
                addBotMessage("🎉 Congratulations! You've unlocked the Matrix mode! The future is now! 🚀");
                if (!chatInterface.hasClass('active')) {
                    chatInterface.addClass('active');
                }
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
    
    // Matrix mode styles
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            .matrix-mode {
                animation: matrixGlow 2s ease-in-out infinite alternate;
            }
            
            @keyframes matrixGlow {
                from { 
                    filter: hue-rotate(0deg) brightness(1);
                }
                to { 
                    filter: hue-rotate(120deg) brightness(1.2);
                }
            }
            
            .matrix-mode .tech-card {
                box-shadow: 0 0 20px rgba(0, 255, 0, 0.5) !important;
            }
        `)
        .appendTo('head');
    
    
});

