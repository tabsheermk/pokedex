package com.pokedex.pb.cache;

import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class CacheMonitor {

    private final CacheManager cacheManager;

    @Scheduled(fixedRate = 10000)
    public void logCacheStats() {
        Cache cache = cacheManager.getCache("pokemon");
        if (cache == null) return;

        com.github.benmanes.caffeine.cache.Cache<?, ?> nativeCache =
                (com.github.benmanes.caffeine.cache.Cache<?, ?>) cache.getNativeCache();

        System.out.println("pokemon cache size: " + nativeCache.estimatedSize());
        System.out.println("pokemon cache stats: " + nativeCache.stats());
    }
}
