import { useEffect } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';

const getRotationTransition = (duration, from, loop = true) => ({
    from,
    to: from + 360,
    ease: 'linear',
    duration,
    type: 'tween',
    repeat: loop ? Infinity : 0
});

const getTransition = (duration, from) => ({
    rotate: getRotationTransition(duration, from),
    scale: {
        type: 'spring',
        damping: 20,
        stiffness: 300
    }
});

const CircularText = ({
    text,
    spinDuration = 20,
    onHover = 'speedUp',
    className = '',
    radius = 80
}) => {
    const letters = Array.from(text);
    const controls = useAnimation();
    const rotation = useMotionValue(0);

    useEffect(() => {
        const start = rotation.get();
        controls.start({
            rotate: start + 360,
            scale: 1,
            transition: getTransition(spinDuration, start)
        });
    }, [spinDuration, text, onHover, controls, rotation]);

    const handleHoverStart = () => {
        const start = rotation.get();
        if (!onHover) return;

        let transitionConfig;
        let scaleVal = 1;

        switch (onHover) {
            case 'slowDown':
                transitionConfig = getTransition(spinDuration * 2, start);
                break;
            case 'speedUp':
                transitionConfig = getTransition(spinDuration / 4, start);
                break;
            case 'pause':
                transitionConfig = {
                    rotate: { type: 'spring', damping: 20, stiffness: 300 },
                    scale: { type: 'spring', damping: 20, stiffness: 300 }
                };
                scaleVal = 1;
                break;
            case 'goBonkers':
                transitionConfig = getTransition(spinDuration / 20, start);
                scaleVal = 0.8;
                break;
            default:
                transitionConfig = getTransition(spinDuration, start);
        }

        controls.start({
            rotate: start + 360,
            scale: scaleVal,
            transition: transitionConfig
        });
    };

    const handleHoverEnd = () => {
        const start = rotation.get();
        controls.start({
            rotate: start + 360,
            scale: 1,
            transition: getTransition(spinDuration, start)
        });
    };

    return (
        <div className="flex items-center justify-center min-h-screen ">
            <motion.div
                className={`relative ${className}`}
                style={{
                    rotate: rotation,
                    width: `${radius * 2}px`,
                    height: `${radius * 2}px`
                }}
                initial={{ rotate: 0 }}
                animate={controls}
                onMouseEnter={handleHoverStart}
                onMouseLeave={handleHoverEnd}
            >
                {letters.map((letter, i) => {
                    const angle = (360 / letters.length) * i;
                    const angleInRadians = (angle * Math.PI) / 180;

                    // Calculate x and y positions for circular arrangement
                    const x = Math.cos(angleInRadians) * radius;
                    const y = Math.sin(angleInRadians) * radius;

                    return (
                        <span
                            key={i}
                            className="absolute text-2xl font-bold text-purple-400"
                            style={{
                                left: '50%',
                                top: '50%',
                                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle + 90}deg)`,
                                transformOrigin: 'center'
                            }}
                        >
                            {letter}
                        </span>
                    );
                })}

                {/* Center decoration */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-16 h-16  rounded-full flex items-center justify-center">
                        <div className="w-12 h-12  rounded-full"></div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

// Demo usage
export default function App() {
    return (
        <CircularText
            text="PLEASE WAIT • I'm Veangeance • "
            onHover="speedUp"
            spinDuration={10}
            radius={100}
        />
    );
}